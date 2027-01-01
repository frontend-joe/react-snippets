import { useState } from "react";
import { Bell } from "lucide-react";
import "./Notify.css";

export const Notify = () => {
  const [count, setCount] = useState(0);

  return (
    <button
      type="button"
      aria-label={`Notifications: ${count}`}
      className="notify-btn"
      onClick={() => setCount((value) => (value >= 9 ? 1 : value + 1))}
    >
      <Bell key={`bell-${count}`} className="bell" size={30} strokeWidth={2.2} />
      {count > 0 && (
        <span key={count} className="badge">
          {count}
        </span>
      )}
    </button>
  );
};
