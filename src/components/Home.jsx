import { useState } from "react";

function Home({ onStart }) {
  const [name, setName] = useState("");

  return (
    <div className="screen home-screen">
      <div className="home-icon">🧠</div>
      <h1>React Quiz</h1>
      <p className="subtitle">Test your frontend knowledge</p>
      <input
        type="text"
        placeholder="Enter your name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && name.trim() && onStart(name.trim())}
      />
      <button
        className="btn-primary"
        disabled={!name.trim()}
        onClick={() => onStart(name.trim())}
      >
        Start Quiz →
      </button>
      <p className="hint">5 questions · 15 seconds each</p>
    </div>
  );
}

export default Home;