import { useEffect, useState } from "react";
import { Check, Copy as CopyIcon } from "lucide-react";
import "./Copy.css";

export const Copy = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    navigator.clipboard?.writeText("npm i lucide-react").catch(() => {});
    setCopied(true);
  };

  return (
    <div className={`copy ${copied ? "copied" : ""}`}>
      <span className="tooltip">Copied to clipboard</span>
      <button type="button" className="copy-btn" onClick={copy}>
        <span className="icon">
          <CopyIcon size={22} strokeWidth={2.4} />
          <Check size={22} strokeWidth={3} />
        </span>
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
};
