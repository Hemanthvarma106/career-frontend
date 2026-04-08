import React, { useState } from "react";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import Result from "./components/Result";

function App() {
  const [screen, setScreen] = useState("home");
  const [scores, setScores] = useState(null);

  return (
    <div>
      {screen === "home" && <Home startQuiz={() => setScreen("quiz")} />}
      {screen === "quiz" && <Quiz setResult={(res) => {
        setScores(res);
        setScreen("result");
      }} />}
      {screen === "result" && <Result scores={scores} />}
    </div>
  );
}

export default App;