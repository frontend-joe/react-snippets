import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import "./Like.css";

export const Like = () => {
  const [liked, setLiked] = useState(false);
  const count = liked ? 129 : 128;

  useEffect(() => {
    if (!liked) return;
    const timer = setTimeout(() => setLiked(false), 1800);
    return () => clearTimeout(timer);
  }, [liked]);

  return (
    <button
      type="button"
      className={`like-btn ${liked ? "liked" : ""}`}
      onClick={() => setLiked(true)}
    >
      <span className="heart">
        <Heart size={26} strokeWidth={2.4} />
      </span>
      <span className="count">
        <span key={count}>{count}</span>
      </span>
    </button>
  );
};
