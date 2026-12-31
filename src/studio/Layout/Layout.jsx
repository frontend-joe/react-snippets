import { Link } from "react-router-dom";
import { sheets } from "../../sheets";
import "./Layout.css";

export const Layout = () => (
  <main className="layout">
    <header className="layout-header">
      <h1>React Snippets</h1>
      <p>Pick a sheet to open it in an Instagram-sized frame.</p>
    </header>
    <ul className="layout-list">
      {sheets.map((sheet) => (
        <li key={sheet.slug}>
          <Link to={`/sheets/${sheet.slug}`}>
            <span className="swatch" style={{ background: sheet.theme.bg }}>
              <span style={{ background: sheet.theme.accent }} />
            </span>
            <span className="name">{sheet.title}</span>
            <span className="count">{sheet.items.length} snippets</span>
          </Link>
        </li>
      ))}
    </ul>
  </main>
);
