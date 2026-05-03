import { useState } from "react";
import UploadBox from "../components/UploadBox";
import ResultCard from "../components/ResultCard";
import "../App.css";

const Dashboard = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="dashboard-center">
      <h1 className="title">Resume Analyzer</h1>

      <div className="card upload-card">
        <UploadBox
          setResult={setResult}
          setLoading={setLoading}
          setError={setError}
        />
      </div>

      {loading && <p className="loading">Analyzing...</p>}
      {error && <p className="error">{error}</p>}

      {result && (
        <div className="card result-card animate">
          <ResultCard result={result} />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
