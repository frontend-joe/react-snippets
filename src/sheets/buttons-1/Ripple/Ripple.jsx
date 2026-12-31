import { useState } from "react";
import "./Ripple.css";

export const Ripple = () => {
  const [ripples, setRipples] = useState([]);

  const addRipple = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const scale = rect.width / button.offsetWidth;

    setRipples((current) => [
      ...current,
      {
        id: Date.now(),
        x: (e.clientX - rect.left) / scale,
        y: (e.clientY - rect.top) / scale,
      },
    ]);
  };

  const removeRipple = (id) =>
    setRipples((current) => current.filter((ripple) => ripple.id !== id));

  return (
    <button type="button" className="ripple-btn" onPointerDown={addRipple}>
      <span>Tap</span>
      {ripples.map((ripple) => (
        <i
          key={ripple.id}
          className="ripple"
          style={{ left: ripple.x, top: ripple.y }}
          onAnimationEnd={() => removeRipple(ripple.id)}
        />
      ))}
    </button>
  );
};
