import { useEffect, useState } from "react";
import "./HoldToConfirm.css";

const HOLD_TIME = 1000;

export const HoldToConfirm = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const next = status === "holding" ? "done" : "idle";
    const timer = setTimeout(() => setStatus(next), status === "holding" ? HOLD_TIME : 1500);
    return () => clearTimeout(timer);
  }, [status]);

  const start = () => status === "idle" && setStatus("holding");
  const cancel = () => status === "holding" && setStatus("idle");

  const label = status === "done" ? "Deleted" : "Hold to delete";

  return (
    <button
      type="button"
      className={`hold-btn ${status}`}
      style={{ "--hold-time": `${HOLD_TIME}ms` }}
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
    >
      <span className="text">{label}</span>
      <span className="fill" aria-hidden="true">
        {label}
      </span>
    </button>
  );
};
