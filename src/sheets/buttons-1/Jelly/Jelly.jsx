import { useState } from "react";
import "./Jelly.css";

export const Jelly = () => {
  const [wobbling, setWobbling] = useState(false);

  return (
    <button
      type="button"
      className={`jelly-btn ${wobbling ? "wobble" : ""}`}
      onClick={() => setWobbling(true)}
      onAnimationEnd={() => setWobbling(false)}
    >
      Boing
    </button>
  );
};
