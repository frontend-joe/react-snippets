import { useState } from "react";
import "./Confetti.css";

const COLORS = ["#8f44fd", "#ff5ca8", "#ffb547", "#3dd6c6"];
const PIECES = 14;

export const Confetti = () => {
  const [bursts, setBursts] = useState([]);

  const burst = () => setBursts((current) => [...current, Date.now()]);

  const removeBurst = (id) =>
    setBursts((current) => current.filter((burstId) => burstId !== id));

  return (
    <button type="button" className="confetti-btn" onClick={burst}>
      Complete
      {bursts.map((id) => (
        <span
          key={id}
          className="burst"
          aria-hidden="true"
          onAnimationEnd={() => removeBurst(id)}
        >
          {Array.from({ length: PIECES }, (_, index) => (
            <i
              key={index}
              style={{
                "--angle": `${(360 / PIECES) * index}deg`,
                "--distance": `${70 + (index % 3) * 18}px`,
                "--color": COLORS[index % COLORS.length],
              }}
            />
          ))}
        </span>
      ))}
    </button>
  );
};
