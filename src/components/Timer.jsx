import { useState, useEffect } from "react";

function Timer({ duration, onTimeUp, stopped }) {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    if (stopped) return;
    if (time === 0) { onTimeUp(); return; }
    const t = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [time, stopped]);

  const pct = (time / duration) * 100;
  const color = time > 8 ? "#4ade80" : time > 4 ? "#facc15" : "#f87171";

  return (
    <div className="timer">
      <svg width="48" height="48" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4"/>
        <circle
          cx="24" cy="24" r="20"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={`${2 * Math.PI * 20}`}
          strokeDashoffset={`${2 * Math.PI * 20 * (1 - pct / 100)}`}
          strokeLinecap="round"
          transform="rotate(-90 24 24)"
          style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s" }}
        />
        <text x="24" y="29" textAnchor="middle" fill="white" fontSize="13" fontWeight="500">
          {time}
        </text>
      </svg>
    </div>
  );
}

export default Timer;