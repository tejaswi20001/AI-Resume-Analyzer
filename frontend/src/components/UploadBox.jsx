import { useState } from "react";

const UploadBox = ({ setResult, setLoading, setError }) => {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState(""); // ✅ NEW

  const handleAnalyze = async () => {
    if (!file) {
      setError?.("Please upload a file");
      return;
    }

    setLoading(true);
    setError?.("");
    setResult(null);

    try {
      // =========================
      // STEP 1: Upload PDF
      // =========================
      const formData = new FormData();
      formData.append("resume", file);

      const uploadRes = await fetch(`${import.meta.env.VITE_API_URL}/upload`, {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();
      console.log("UPLOAD DATA:", uploadData);

      if (!uploadRes.ok) {
        throw new Error(
          uploadData.message || uploadData.error || "Upload failed",
        );
      }

      if (
        !uploadData.extractedText ||
        uploadData.extractedText.trim().length < 20
      ) {
        throw new Error(
          "Unable to extract text from resume. Try a different PDF.",
        );
      }

      // =========================
      // STEP 2: Analyze with AI
      // =========================
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("You are not logged in. Please login again.");
      }

      const analyzeRes = await fetch(
        `${import.meta.env.VITE_API_URL}/analyze`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ correct format
          },
          body: JSON.stringify({
            text: uploadData.extractedText,
            jobDescription: jobDesc, // ✅ NEW
          }),
        },
      );

      const analyzeData = await analyzeRes.json();
      console.log("ANALYZE DATA:", analyzeData);

      if (!analyzeRes.ok) {
        throw new Error(
          analyzeData.message ||
            analyzeData.error ||
            JSON.stringify(analyzeData) ||
            "Analysis failed",
        );
      }

      // =========================
      // STEP 3: Parse AI Response
      // =========================
      let parsedResult;

      if (analyzeData.score) {
        parsedResult = analyzeData;
      } else if (analyzeData.raw) {
        try {
          const cleaned = analyzeData.raw
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

          parsedResult = JSON.parse(cleaned);
        } catch (err) {
          console.error("Parsing failed:", err);
          parsedResult = { error: "Invalid AI response format" };
        }
      } else {
        parsedResult = {
          error: "Unexpected response format from server",
        };
      }

      setResult(parsedResult);
    } catch (err) {
      console.error("ERROR:", err);
      setError?.(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-box">
      <label className="file-upload">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => {
            setFile(e.target.files[0]);
            setError?.("");
            setResult(null);
          }}
        />
        <span>Choose Resume</span>
      </label>

      <textarea
        placeholder="Paste job description (optional)"
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
      />

      {file && <p className="file-name">📄 {file.name}</p>}

      <button onClick={handleAnalyze} disabled={!file}>
        Analyze Resume
      </button>
    </div>
  );
};

export default UploadBox;
