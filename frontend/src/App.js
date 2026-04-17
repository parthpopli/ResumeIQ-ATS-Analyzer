import { useState } from "react";
import "./App.css";

function App() {
  const [jd, setJd] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!file) {
      alert("Upload your resume first");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("jd_text", jd);

      const response = await fetch("http://127.0.0.1:8000/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setResult(data.result || data);
    } catch (err) {
      alert("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <h1 className="title">ATS Resume Analyzer</h1>

      {/* Upload Box */}
      <div className="upload-box">
        <p>📄 Upload your resume here</p>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />
      </div>

      {/* Job Description */}
      <textarea
        className="jd-box"
        placeholder="Paste Job Description here..."
        value={jd}
        onChange={(e) => setJd(e.target.value)}
      />

      {/* Button */}
      <button className="analyze-btn" onClick={handleAnalyze}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      {/* Results */}
      {result && (
        <div className="result-container">

          {/* SCORE */}
          {result.score && (
            <div className="score-box">
              <h2>Score</h2>
              <p>{result.score}/100</p>
            </div>
          )}

          {/* MISSING SKILLS */}
          {result.missing_skills && (
            <div className="result-box">
              <h3>Missing Skills</h3>
              <ul>
                {result.missing_skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          )}

          {/* SUGGESTIONS */}
          {result.suggestions && (
            <div className="result-box">
              <h3>What to Add</h3>
              <ul>
                {result.suggestions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

export default App;