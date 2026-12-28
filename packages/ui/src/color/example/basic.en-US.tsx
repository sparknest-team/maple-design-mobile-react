import "@maple-design/ui-react/utilities/style";
import type { CSSProperties } from "react";

const statuses = ["primary", "success", "warning", "danger", "info"];
const contentRoles = ["content-primary", "content-secondary", "content-tertiary", "content-decorative", "content-disabled"];
const fillRoles = ["surface-muted", "fill-subtle", "fill-default", "fill-strong"];
const borderRoles = ["border-subtle", "border-default", "border-emphasis", "border-strong"];
const surfaceRoles = ["surface-page", "surface-default", "surface-raised", "surface-elevated", "surface-overlay"];
const chipStyle: CSSProperties = { padding: "4px 8px", borderRadius: 4 };
const rowStyle: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 };

export default function ColorExample() {
  return (
    <section aria-label="Semantic colors" style={{ padding: 16 }}>
      <div className="mp-content-primary" style={{ marginBottom: 8, fontWeight: 600 }}>Status</div>
      <div style={rowStyle}>
        {statuses.map(status => (
          <div key={status} className={`mp-${status} mp-bg-${status}`} style={chipStyle}>
            mp-{status}
          </div>
        ))}
      </div>

      <div className="mp-content-primary" style={{ marginTop: 24, marginBottom: 8, fontWeight: 600 }}>Content / Fill / Border / Surface</div>
      <div style={rowStyle}>
        {contentRoles.map(role => (
          <div key={role} className={`mp-${role}`}>mp-{role}</div>
        ))}
      </div>
      <div style={{ ...rowStyle, marginTop: 8 }}>
        {fillRoles.map(role => (
          <div key={role} className={`mp-${role} mp-content-primary`} style={chipStyle}>mp-{role}</div>
        ))}
      </div>
      <div style={{ ...rowStyle, marginTop: 8 }}>
        {borderRoles.map(role => (
          <div
            key={role}
            className={`mp-${role} mp-content-primary`}
            style={{ ...chipStyle, borderWidth: 2, borderStyle: "solid" }}
          >
            mp-{role}
          </div>
        ))}
      </div>
      <div style={{ ...rowStyle, marginTop: 8 }}>
        {surfaceRoles.map(role => (
          <div
            key={role}
            className={`mp-${role} mp-border-default mp-content-primary`}
            style={{ ...chipStyle, borderWidth: 1, borderStyle: "solid" }}
          >
            mp-{role}
          </div>
        ))}
      </div>
    </section>
  );
}
