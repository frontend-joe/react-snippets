import { ArrowRight } from "lucide-react";
import "./ArrowSlide.css";

export const ArrowSlide = () => (
  <button type="button" className="arrow-slide">
    Next
    <span className="icon">
      <ArrowRight size={24} strokeWidth={2.5} />
      <ArrowRight size={24} strokeWidth={2.5} />
    </span>
  </button>
);
