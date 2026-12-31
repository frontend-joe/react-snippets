import { useState } from "react";
import { Heart } from "lucide-react";
import { brand } from "../brand";
import "./Avatar.css";

export const Avatar = () => {
  const [missing, setMissing] = useState(false);

  return (
    <span className="avatar">
      {missing ? (
        <span className="initials">{brand.initials}</span>
      ) : (
        <img src={brand.avatar} alt={brand.handle} onError={() => setMissing(true)} />
      )}
      <span className="badge">
        <Heart size={18} strokeWidth={2.5} />
      </span>
    </span>
  );
};
