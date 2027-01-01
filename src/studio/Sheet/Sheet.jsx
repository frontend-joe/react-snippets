import { Bookmark, MessageCircle } from "lucide-react";
import { Cell } from "../Cell/Cell";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { brand } from "../brand";
import "./Sheet.css";

export const Sheet = ({ sheet, format, autoplay, dark, onToggleDark }) => {
  const { demo = {} } = sheet;
  const theme = dark ? sheet.darkTheme : sheet.theme;

  return (
    <section
      className={`sheet ${format} ${dark ? "dark" : ""}`}
      style={{
        "--sheet-bg": theme.bg,
        "--sheet-ink": theme.ink,
        "--sheet-muted": theme.muted,
        "--sheet-line": theme.line,
        "--sheet-tile": theme.tile,
        "--sheet-accent": theme.accent,
        "--sheet-columns": sheet.columns,
        "--sheet-snippet-scale": sheet.snippetScale ?? 1,
        "--sheet-label-size": `${sheet.labelSize ?? 22}px`,
      }}
    >
      <header className="sheet-header">
        <div>
          <h1>{sheet.title}</h1>
          <p className="kicker">
            {sheet.kicker} <span>|</span> {sheet.volume} <span>|</span> by{" "}
            {brand.handle}
          </p>
        </div>
        <ThemeToggle dark={dark} onToggle={onToggleDark} />
      </header>

      <div className="sheet-grid">
        {sheet.items.map((item, index) => (
          <Cell
            key={item.label}
            index={index}
            item={item}
            autoplay={autoplay}
            cycle={demo.cycle ?? 5200}
            stagger={demo.stagger ?? 380}
          />
        ))}
      </div>

      <footer className="sheet-footer">
        <span className="cta">
          <MessageCircle size={24} strokeWidth={2} />
          Comment <strong>{sheet.keyword}</strong> for the code
        </span>
        <span className="save">
          Save for later
          <Bookmark size={24} strokeWidth={2} />
        </span>
      </footer>
    </section>
  );
};
