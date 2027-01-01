import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import "./ThemeSwitch.css";

export const ThemeSwitch = () => {
  const [dark, setDark] = useState(false);

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      className={`theme-switch ${dark ? "dark" : ""}`}
      onClick={() => setDark((value) => !value)}
    >
      <Sun size={28} strokeWidth={2.2} />
      <Moon size={28} strokeWidth={2.2} />
    </button>
  );
};
