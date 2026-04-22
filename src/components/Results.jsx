import questions from "../data/questions";

function Results({ score, playerName, onRestart }) {
  const total = questions.length;
  const pct = Math.round((score / total) * 100);

  const getMessage = () => {
    if (pct === 100) return { emoji: "🏆", msg: "Perfect Score!" };
    if (pct >= 80) return { emoji: "🎉", msg: "Excellent!" };
    if (pct >= 60) return { emoji: "👍", msg: "Good Job!" };
    if (pct >= 40) return { emoji: "📚", msg: "Keep Practicing!" };
    return { emoji: "💪", msg: "Don't Give Up!" };
  };

  const { emoji, msg } = getMessage();

  return (
    <div className="screen results-screen">
      <div className="result-emoji">{emoji}</div>
      <h2>{msg}</h2>
      <p className="player-name">Well done, {playerName}!</p>

      <div className="score-circle">
        <span className="score-num">{score}</span>
        <span className="score-total">/ {total}</span>
      </div>

      <p className="score-pct">{pct}% correct</p>

      <button className="btn-primary" onClick={onRestart}>
        Play Again →
      </button>
    </div>
  );
}

export default Results;