import React from "react";
import "./../styles/result.css";

function Result({ scores }) {

  // 🔥 get top career
  const topCareer = scores?.result || "Not Found";

  return (
    <div className="result">
      <div className="result-box">

        <h1>🏆 Your Career Match</h1>

        {/* 🔥 MAIN RESULT */}
        <h2 style={{ marginTop: "20px", color: "#00ffcc" }}>
          {topCareer.toUpperCase()} 🚀
        </h2>

        <p style={{ marginTop: "20px" }}>
          Based on your answers, this field matches your interests,
          skills, and personality.
        </p>

        <p>📌 Keep improving your skills in this domain!</p>

      </div>
    </div>
  );
}

export default Result;