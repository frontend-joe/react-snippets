import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Frame } from "../Frame/Frame";
import { Sheet } from "../Sheet/Sheet";
import { formats } from "../formats";
import "./Studio.css";

export const Studio = ({ sheet }) => {
  const [format, setFormat] = useState(sheet.format ?? "portrait");
  const [autoplay, setAutoplay] = useState(true);
  const [hideUi, setHideUi] = useState(false);
  const [dark, setDark] = useState(false);
  const [runId, setRunId] = useState(0);

  const nextFormat = () =>
    setFormat((current) => (current === "portrait" ? "square" : "portrait"));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "a") setAutoplay((on) => !on);
      if (key === "f") nextFormat();
      if (key === "h") setHideUi((on) => !on);
      if (key === "d") setDark((on) => !on);
      if (key === "r") setRunId((id) => id + 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const { width, height } = formats[format];

  return (
    <main className={`studio ${hideUi ? "hide-ui" : ""}`}>
      <header className="studio-toolbar">
        <Link to="/" className="back">
          ← Sheets
        </Link>
        <span className="title">{sheet.title}</span>
        <div className="actions">
          <button type="button" onClick={nextFormat}>
            {formats[format].name} <kbd>F</kbd>
          </button>
          <button
            type="button"
            className={dark ? "on" : ""}
            onClick={() => setDark((on) => !on)}
          >
            Dark <kbd>D</kbd>
          </button>
          <button
            type="button"
            className={autoplay ? "on" : ""}
            onClick={() => setAutoplay((on) => !on)}
          >
            Autoplay <kbd>A</kbd>
          </button>
          <button type="button" onClick={() => setRunId((id) => id + 1)}>
            Restart <kbd>R</kbd>
          </button>
          <button type="button" onClick={() => setHideUi(true)}>
            Hide <kbd>H</kbd>
          </button>
        </div>
      </header>
      <Frame width={width} height={height}>
        <Sheet
          key={runId}
          sheet={sheet}
          format={format}
          autoplay={autoplay}
          dark={dark}
          onToggleDark={() => setDark((on) => !on)}
        />
      </Frame>
    </main>
  );
};
