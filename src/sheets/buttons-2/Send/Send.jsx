import { useEffect, useState } from "react";
import { Send as SendIcon } from "lucide-react";
import "./Send.css";

export const Send = () => {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 1800);
    return () => clearTimeout(timer);
  }, [sent]);

  return (
    <button
      type="button"
      className={`send-btn ${sent ? "sent" : ""}`}
      onClick={() => setSent(true)}
    >
      <span className="icon">
        <SendIcon size={22} strokeWidth={2.4} />
      </span>
      {sent ? "Sent" : "Send"}
    </button>
  );
};
