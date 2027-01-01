import { useState } from "react";
import "./Spotlight.css";

export const Spotlight = () => {
  const [spot, setSpot] = useState({ x: 0, y: 0 });

  const onPointerMove = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const scale = rect.width / button.offsetWidth;
    setSpot({
      x: (e.clientX - rect.left) / scale,
      y: (e.clientY - rect.top) / scale,
    });
  };

  return (
    <button
      type="button"
      className="spotlight-btn"
      style={{ "--x": `${spot.x}px`, "--y": `${spot.y}px` }}
      onPointerMove={onPointerMove}
    >
      <span>Spotlight</span>
    </button>
  );
};
