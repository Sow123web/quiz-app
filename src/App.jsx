import { useState } from "react";
import Home from "./components/Home";
import Question from "./components/Question";
import Results from "./components/Results";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("home"); // "home" | "quiz" | "results"
  const [playerName, setPlayerName] = useState("");
  const [score, setScore] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleStart = (name) => {
    setPlayerName(name);
    setScore(0);
    setCurrentIndex(0);
    setScreen("quiz");
  };

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore((s) => s + 1);
  };

  const handleNext = (index, total) => {
    if (index + 1 >= total) {
      setScreen("results");
    } else {
      setCurrentIndex(index + 1);
    }
  };

  const handleRestart = () => {
    setScreen("home");
  };

  return (
    <div className="app">
      {screen === "home" && <Home onStart={handleStart} />}
      {screen === "quiz" && (
        <Question
          currentIndex={currentIndex}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      )}
      {screen === "results" && (
        <Results
          score={score}
          playerName={playerName}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;