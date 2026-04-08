import React from "react";
import "./../styles/home.css";

function Home({ startQuiz }) {
  return (
    <div className="home">
      <h1>🎯 Career Assessment Tool</h1>
      <p>Discover your future with AI-based analysis 🚀</p>

      <button onClick={startQuiz} className="start-btn">
        🚀 Start Assessment
      </button>

      <div className="cards">
        <div className="card">🧠 Analyze Your Skills</div>
        <div className="card">🎨 Discover Interests</div>
        <div className="card">💼 Get Career Suggestions</div>
      </div>
    </div>
  );
}

export default Home;