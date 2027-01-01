import "./TextRoll.css";

const LABEL = "Rollover";

export const TextRoll = () => (
  <button type="button" className="text-roll" aria-label={LABEL}>
    <span className="letters" aria-hidden="true">
      {[...LABEL].map((letter, index) => (
        <span key={index} style={{ "--i": index }}>
          {letter}
        </span>
      ))}
    </span>
  </button>
);
