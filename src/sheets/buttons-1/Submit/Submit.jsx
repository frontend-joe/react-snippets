import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import "./Submit.css";

const nextStatus = { loading: "done", done: "idle" };
const duration = { loading: 1200, done: 1400 };

export const Submit = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus(nextStatus[status]), duration[status]);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <button
      type="button"
      className={`submit-btn ${status}`}
      onClick={() => status === "idle" && setStatus("loading")}
    >
      <span className="text">Submit</span>
      <span className="spinner" />
      <Check className="check" size={30} strokeWidth={3} />
    </button>
  );
};
