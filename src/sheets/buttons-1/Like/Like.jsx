import { useState } from "react";
import { Heart } from "lucide-react";
import "./Like.css";

export const Like = () => {
  const [liked, setLiked] = useState(false);
  const count = liked ? 129 : 128;

  return (
    <button
      type="button"
      className={`like-btn ${liked ? "liked" : ""}`}
      onClick={() => setLiked((on) => !on)}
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
