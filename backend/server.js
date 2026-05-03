const express = require("express");
const OpenAI = require("openai");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const fs = require("fs");
const pool = require("./db.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authMiddleware = require("./authMiddleware.js");

require("dotenv").config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const app = express();

app.use(cors());
app.use(express.json());

// multer config
const upload = multer({ dest: "uploads/" });

// test route
app.get("/", (req, res) => {
  res.send("Server running");
});

// =======================
// 📄 UPLOAD ROUTE
// =======================
app.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;

    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);

    const text = pdfData.text;

    fs.unlinkSync(filePath);

    if (!text || text.trim().length < 20) {
      return res.status(400).json({
        error: "Unable to extract text from PDF",
      });
    }

    res.json({
      success: true,
      extractedText: text.slice(0, 2000),
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.status(500).json({ error: "Failed to process file" });
  }
});

// =======================
// 🤖 ANALYZE ROUTE
// =======================
app.post("/analyze", authMiddleware, async (req, res) => {
  try {
    const { text, jobDescription } = req.body;

    if (!text) {
      return res.status(400).json({ error: "No text provided" });
    }

    const trimmedText = text.slice(0, 3000);

    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: `You are an expert ATS (Applicant Tracking System) and resume reviewer.

Analyze the resume in detail and compare it with the job description.

Return STRICT JSON ONLY in this format:

{
  "score": number,
  "match_percentage": number,
  "summary": "short explanation of candidate strength",
  "resume_text": "cleaned resume text",
"matched_skills": [],
"missing_skills": [],
  "improvements": [
    "clear actionable improvement 1",
    "clear actionable improvement 2"
  ],
  "rewrite_suggestions": [
  {
    "original": "weak sentence",
    "improved": "strong ATS optimized sentence"
  }
]
}

RULES:
- Score must be 0–100
- Match percentage must reflect job fit
- Missing skills must be SPECIFIC (tools, tech, concepts)
- Improvements must be ACTIONABLE (not generic)
- Summary must be 1–2 lines
- Do NOT return explanations outside JSON

Resume:
${trimmedText}

Job Description:
${jobDescription || "N/A"}
`,
    });

    const raw = response.output_text;

    let result;
    try {
      result = JSON.parse(raw);
    } catch {
      result = { raw };
    }

    if (result.score) {
      await pool.query(
        `INSERT INTO analyses (user_id, score, missing_skills, improvements, job_description)
   VALUES ($1, $2, $3, $4, $5)`,
        [
          req.user.id,
          result.score,
          result.missing_skills || [],
          result.improvements || [],
          jobDescription || "",
        ],
      );
    }

    res.json(result);
  } catch (error) {
    console.error("AI ERROR:", error.message);
    res.status(500).json({
      error: "AI analysis failed",
    });
  }
});

// =======================
// 🧑 SIGNUP
// =======================
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  console.log(email);

  try {
    if (!email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3)",
      [name, email, hashedPassword],
    );

    res.json({ message: "User created successfully" });
  } catch (error) {
    console.error("SIGNUP ERROR:", error);
    res.status(500).json({ error: "Signup failed" });
  }
});

// =======================
// 🔐 LOGIN
// =======================
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password required",
      });
    }

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );

    if (existingUser.rows.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = existingUser.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.json({ token });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

// =======================
// 🚀 START SERVER
// =======================

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
