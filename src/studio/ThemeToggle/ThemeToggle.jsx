import { Moon, Sun } from "lucide-react";
import "./ThemeToggle.css";

export const ThemeToggle = ({ dark, onToggle }) => (
  <button
    type="button"
    role="switch"
    aria-checked={dark}
    aria-label="Dark mode"
    className={`theme-toggle ${dark ? "dark" : ""}`}
    onClick={onToggle}
  >
    <span className="knob" />
    <Sun size={24} strokeWidth={2.2} />
    <Moon size={24} strokeWidth={2.2} />
  </button>
);
