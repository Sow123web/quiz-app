import { useState, useEffect } from "react";
import questions from "../data/questions";
import OptionButton from "./OptionButton";
import ProgressBar from "./ProgressBar";
import Timer from "./Timer";

function Question({ currentIndex, onAnswer, onNext }) {
  const [selected, setSelected] = useState(null);
  const [timeUp, setTimeUp] = useState(false);
  const current = questions[currentIndex];

  // Auto-advance when time runs out
  useEffect(() => {
    if (timeUp) {
      const t = setTimeout(() => advance(null), 800);
      return () => clearTimeout(t);
    }
  }, [timeUp]);

  const handleSelect = (option) => {
    if (selected || timeUp) return;
    setSelected(option);
    onAnswer(option === current.answer);
    setTimeout(() => advance(option), 1000);
  };

  const advance = () => {
    setSelected(null);
    setTimeUp(false);
    onNext(currentIndex, questions.length);
  };

  return (
    <div className="screen quiz-screen">
      <div className="quiz-header">
        <span className="q-counter">
          {currentIndex + 1} / {questions.length}
        </span>
        <Timer
          key={currentIndex}
          duration={15}
          onTimeUp={() => setTimeUp(true)}
          stopped={!!selected}
        />
      </div>

      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <div className="question-box">
        <p className="question-text">{current.question}</p>
      </div>

      <div className="options-grid">
        {current.options.map((option) => (
          <OptionButton
            key={option}
            option={option}
            selected={selected}
            correct={current.answer}
            onClick={() => handleSelect(option)}
            disabled={!!selected || timeUp}
          />
        ))}
      </div>

      {timeUp && !selected && (
        <p className="time-up-msg">⏰ Time's up!</p>
      )}
    </div>
  );
}

export default Question;