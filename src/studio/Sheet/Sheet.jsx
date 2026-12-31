import { Bookmark, MessageCircle } from "lucide-react";
import { Avatar } from "../Avatar/Avatar";
import { Cell } from "../Cell/Cell";
import { brand } from "../brand";
import "./Sheet.css";

export const Sheet = ({ sheet, format, autoplay }) => {
  const { theme, demo = {} } = sheet;

  return (
    <section
      className={`sheet ${format}`}
      style={{
        "--sheet-bg": theme.bg,
        "--sheet-ink": theme.ink,
        "--sheet-muted": theme.muted,
        "--sheet-line": theme.line,
        "--sheet-accent": theme.accent,
        "--sheet-columns": sheet.columns,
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
        <div className="aside">
          <p>
            made with
            <span>bare love</span>
          </p>
          <Avatar />
        </div>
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
          <MessageCircle size={28} strokeWidth={2} />
          Comment <strong>{sheet.keyword}</strong> for the code
        </span>
        <span className="save">
          Save for later
          <Bookmark size={28} strokeWidth={2} />
        </span>
      </footer>
    </section>
  );
};
