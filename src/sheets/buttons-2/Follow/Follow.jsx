import { useEffect, useState } from "react";
import { Check, UserPlus } from "lucide-react";
import "./Follow.css";

export const Follow = () => {
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    if (!following) return;
    const timer = setTimeout(() => setFollowing(false), 1800);
    return () => clearTimeout(timer);
  }, [following]);

  return (
    <button
      type="button"
      className={`follow-btn ${following ? "following" : ""}`}
      onClick={() => setFollowing(true)}
    >
      <span className="icon">
        <UserPlus size={22} strokeWidth={2.4} />
        <Check size={22} strokeWidth={3} />
      </span>
      {following ? "Following" : "Follow"}
    </button>
  );
};
