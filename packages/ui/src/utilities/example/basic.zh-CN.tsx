import "@maple-design/ui-react/utilities/style";

const statusColors = ["primary", "success", "warning", "danger", "info"] as const;
const contentRoles = ["content-primary", "content-secondary", "content-tertiary", "content-decorative", "content-disabled"] as const;
const fillRoles = ["surface-muted", "fill-subtle", "fill-default", "fill-strong"] as const;
const surfaceRoles = ["surface-page", "surface-default", "surface-raised", "surface-overlay"] as const;
const spaceSamples = [
  { cls: "mp-mt-16 mp-px-8", label: "mp-mt-16 mp-px-8", style: { marginTop: 16, paddingInline: 8, borderRadius: 4 } },
  { cls: "mp-p-16", label: "mp-p-16", style: { padding: 16, borderRadius: 4 } },
  { cls: "mp-mx-24 mp-my-8", label: "mp-mx-24 mp-my-8", style: { margin: "8px 24px", borderRadius: 4 } },
] as const;
const roundedSamples = [
  { cls: "mp-rounded-sm", radius: 2 },
  { cls: "mp-rounded-md", radius: 4 },
  { cls: "mp-rounded-lg", radius: 8 },
] as const;

export default function UtilitiesExample() {
  return (
    <div className="utilities-demo" style={{ padding: 16 }}>
      <div className="mp-content-primary" style={{ marginBottom: 8, fontWeight: 600 }}>Color</div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
        {statusColors.map(name => (
          <div
            key={name}
            className={`mp-${name} mp-bg-${name}`}
            style={{ padding: "4px 8px", borderRadius: 4 }}
          >
            mp-{name}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: 16, gap: 8 }}>
        {contentRoles.map(role => (
          <div key={role} className={`mp-${role}`}>mp-{role}</div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: 8, gap: 8 }}>
        {fillRoles.map(role => (
          <div
            key={role}
            className={`mp-${role} mp-content-primary`}
            style={{ padding: "4px 8px", borderRadius: 4 }}
          >
            mp-{role}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: 8, gap: 8 }}>
        {surfaceRoles.map(role => (
          <div
            key={role}
            className={`mp-border-default mp-content-primary mp-${role}`}
            style={{ padding: "4px 8px", borderRadius: 4, borderWidth: 1, borderStyle: "solid" }}
          >
            mp-{role}
          </div>
        ))}
      </div>

      <div className="mp-content-primary" style={{ marginTop: 24, marginBottom: 8, fontWeight: 600 }}>Spacing</div>
      <div className="mp-fill-subtle" style={{ padding: 8, borderRadius: 6, display: "flow-root" }}>
        {spaceSamples.map(item => (
          <div key={item.label} className={`mp-bg-primary mp-primary ${item.cls}`} style={item.style}>
            {item.label}
          </div>
        ))}
      </div>

      <div className="mp-content-primary" style={{ marginTop: 24, marginBottom: 8, fontWeight: 600 }}>Flex</div>
      <div
        className="mp-surface-muted"
        style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderRadius: 6, padding: "8px 16px" }}
      >
        <span className="mp-content-primary">start</span>
        <span className="mp-content-tertiary">space-between</span>
        <span className="mp-primary">end</span>
      </div>

      <div className="mp-content-primary" style={{ marginTop: 24, marginBottom: 8, fontWeight: 600 }}>Rounded</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {roundedSamples.map(item => (
          <div
            key={item.cls}
            className={`mp-fill-subtle mp-content-primary ${item.cls}`}
            style={{ padding: "8px 16px", borderRadius: item.radius }}
          >
            {item.cls}
          </div>
        ))}
      </div>
    </div>
  );
}
