import { useState } from "react";
import "./Toggle.css";

export const Toggle = () => {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Notifications"
      className={`toggle-btn ${on ? "on" : ""}`}
      onClick={() => setOn((value) => !value)}
    >
      <span className="knob" />
    </button>
  );
};
