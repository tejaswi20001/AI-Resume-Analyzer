import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import HighlightResume from "./HighlightResume";

const ResultCard = ({ result }) => {
  // 🔒 Safe data extraction
  const score = Number(result?.score ?? 0);
  const match = Number(result?.match_percentage ?? 0);
  const summary = result?.summary || "No summary available";

  const missingSkills = result?.missing_skills || result?.missingSkills || [];

  const matchedSkills = result?.matched_skills || [];
  const improvements = result?.improvements || [];
  const rewriteSuggestions = result?.rewrite_suggestions || [];
  const resumeText = result?.resume_text || "";

  // 🟣 Animated score (safe reset)
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 1;
      setDisplayScore(start);
      if (start >= score) clearInterval(interval);
    }, 15);

    return () => clearInterval(interval); // ✅ prevents memory leak
  }, [score]);

  // 🟣 Circle math
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  // 📄 PDF download (handles long text safely)
  const downloadPDF = () => {
    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(16);
    doc.text("Resume Analysis Report", 20, y);
    y += 10;

    doc.setFontSize(12);
    doc.text(`Score: ${score}`, 20, y);
    y += 8;

    doc.text(`Match: ${match}%`, 20, y);
    y += 10;

    doc.text("Summary:", 20, y);
    y += 8;

    const summaryLines = doc.splitTextToSize(summary, 170);
    doc.text(summaryLines, 20, y);
    y += summaryLines.length * 6;

    y += 6;
    doc.text("Missing Skills:", 20, y);
    y += 8;

    missingSkills.forEach((s) => {
      doc.text(`- ${s}`, 20, y);
      y += 6;
    });

    y += 6;
    doc.text("Improvements:", 20, y);
    y += 8;

    improvements.forEach((imp) => {
      doc.text(`- ${imp}`, 20, y);
      y += 6;
    });

    doc.save("resume-report.pdf");
  };

  return (
    <div className="results">
      {/* 🔵 SCORE */}
      <div className="score-wrapper">
        <div className="score-circle">
          <svg width="150" height="150">
            <circle
              cx="75"
              cy="75"
              r={radius}
              stroke="#1e293b"
              strokeWidth="10"
              fill="none"
            />
            <circle
              cx="75"
              cy="75"
              r={radius}
              stroke="#6366f1"
              strokeWidth="10"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 0.3s ease" }}
            />
          </svg>

          <div className="score-text">{displayScore}</div>
        </div>

        <p className="match">🎯 Match: {match}%</p>
        <p className="summary">{summary}</p>

        <button className="download-btn" onClick={downloadPDF}>
          📄 Download Report
        </button>
      </div>

      {/* 🧠 SKILL COMPARISON */}
      <div className="comparison">
        <div>
          <h4>✅ Your Skills</h4>
          {matchedSkills.length === 0 ? (
            <p className="empty">No matched skills detected</p>
          ) : (
            <div className="chips">
              {matchedSkills.map((s, i) => (
                <span key={i} className="chip green">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4>❌ Missing Skills</h4>
          {missingSkills.length === 0 ? (
            <p className="empty">No major gaps 🎉</p>
          ) : (
            <div className="chips">
              {missingSkills.map((s, i) => (
                <span key={i} className="chip red">
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 🔍 RESUME HIGHLIGHT */}
      {resumeText && (
        <div className="section">
          <h3>🔍 Resume Insights</h3>
          <HighlightResume
            text={resumeText}
            missingSkills={missingSkills}
            matchedSkills={matchedSkills}
          />
        </div>
      )}

      {/* ✍️ REWRITE SUGGESTIONS */}
      <div className="section">
        <h3>✍️ Rewrite Suggestions</h3>

        {rewriteSuggestions.length === 0 ? (
          <p className="empty">No suggestions available</p>
        ) : (
          rewriteSuggestions.map((item, i) => (
            <div key={i} className="rewrite-card">
              <p className="original">❌ {item.original}</p>
              <p className="improved">✅ {item.improved}</p>
            </div>
          ))
        )}
      </div>

      {/* 🚀 IMPROVEMENTS */}
      <div className="section">
        <h3>🚀 Improvements</h3>

        {improvements.length === 0 ? (
          <p className="empty">Looks great 👍</p>
        ) : (
          <ul className="improve-list">
            {improvements.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ResultCard;
