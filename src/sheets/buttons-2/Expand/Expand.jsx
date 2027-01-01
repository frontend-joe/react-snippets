import { Plus } from "lucide-react";
import "./Expand.css";

export const Expand = () => (
  <button type="button" className="expand-btn">
    <Plus size={26} strokeWidth={2.5} />
    <span>Add item</span>
  </button>
);
