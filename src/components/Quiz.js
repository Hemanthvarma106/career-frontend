import React, { useState } from "react";
import questions from "../data/questions";
import "./../styles/quiz.css";

function Quiz({ setResult }) {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState({
    engineering: 0,
    arts: 0,
    medical: 0,
    business: 0,
    it: 0
  });

  const handleAnswer = (type) => {
    const newScores = { ...scores };

    // increase score
    newScores[type] += 3;

    setScores(newScores);

    // move to next question OR send to backend
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {

      // 🔗 BACKEND CONNECTION HERE
      fetch("http://localhost:8080/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newScores)
      })
      .then(res => res.json())
      .then(data => {
        console.log("Backend Response:", data);
        setResult(data); // send result to Result page
      })
      .catch(err => {
        console.error("Error:", err);
      });
    }
  };

  return (
    <div className="quiz">
      <div className="quiz-container">
        
        <div className="progress">
          📊 Question {current + 1} of {questions.length}
        </div>

        <div className="question">
          {questions[current].question}
        </div>

        <div className="options">
          {questions[current].options.map((opt, index) => (
            <button key={index} onClick={() => handleAnswer(opt.type)}>
              {opt.text}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Quiz;