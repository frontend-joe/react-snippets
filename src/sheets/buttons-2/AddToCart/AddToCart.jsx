import { useEffect, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import "./AddToCart.css";

const nextStatus = { adding: "added", added: "idle" };
const duration = { adding: 900, added: 1500 };

export const AddToCart = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus(nextStatus[status]), duration[status]);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <button
      type="button"
      className={`cart-btn ${status}`}
      onClick={() => status === "idle" && setStatus("adding")}
    >
      <span className="label">Add to cart</span>
      <span className="done">
        Added
        <Check size={22} strokeWidth={3} />
      </span>
      <ShoppingCart className="cart" size={28} strokeWidth={2.2} />
    </button>
  );
};
