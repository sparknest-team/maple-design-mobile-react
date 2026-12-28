import "@maple-design/ui-react/utilities/style";
import type { CSSProperties } from "react";

const statuses = ["primary", "success", "warning", "danger", "info"];
const levels = [1, 2, 3, 4];
const chipStyle: CSSProperties = { padding: "4px 8px", borderRadius: 4 };
const rowStyle: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 };

export default function ColorExample() {
  return (
    <section aria-label="Semantic colors" style={{ padding: 16 }}>
      <div className="mp-content-primary" style={{ marginBottom: 8 }}>Status</div>
      <div style={rowStyle}>
        {statuses.map(status => (
          <div key={status} className={`mp-${status} mp-bg-${status}`} style={chipStyle}>
            mp-{status}
          </div>
        ))}
      </div>

      <div className="mp-content-primary" style={{ marginTop: 24, marginBottom: 8 }}>Text / Fill / Border / Bg</div>
      <div style={rowStyle}>
        {levels.map(level => (
          <div key={`t-${level}`} className={`mp-text-${level}`}>mp-text-{level}</div>
        ))}
      </div>
      <div style={{ ...rowStyle, marginTop: 8 }}>
        {levels.map(level => (
          <div key={`f-${level}`} className={`mp-fill-${level}`} style={chipStyle}>mp-fill-{level}</div>
        ))}
      </div>
      <div style={{ ...rowStyle, marginTop: 8 }}>
        {levels.map(level => (
          <div
            key={`bd-${level}`}
            className={`mp-color-border-${level}`}
            style={{ ...chipStyle, borderWidth: 2, borderStyle: "solid" }}
          >
            mp-color-border-{level}
          </div>
        ))}
      </div>
      <div style={{ ...rowStyle, marginTop: 8 }}>
        {[0, 1, 2].map(level => (
          <div
            key={`b-${level}`}
            className={`mp-bg-${level} mp-border-default`}
            style={{ ...chipStyle, borderWidth: 1, borderStyle: "solid" }}
          >
            mp-bg-{level}
          </div>
        ))}
      </div>
    </section>
  );
}
