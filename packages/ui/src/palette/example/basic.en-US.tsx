import "@maple-design/ui-react/style";

const hues = [
  { name: "primary", label: "Primary" },
  { name: "success", label: "Success" },
  { name: "warning", label: "Warning" },
  { name: "danger", label: "Danger" },
  { name: "info", label: "Info" },
  { name: "gray", label: "Gray" },
] as const;

const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export default function PaletteExample() {
  return (
    <div style={{ boxSizing: "border-box", width: "100%", padding: "16px 16px 24px", color: "var(--mp-sys-color-content-primary)" }}>
      <h2 style={{ margin: "8px 0 16px", fontSize: 18, fontWeight: 600, lineHeight: 1.4 }}>Color scale 1–10</h2>
      {hues.map(hue => (
        <div
          key={hue.name}
          style={{
            marginBottom: 20,
            overflow: "hidden",
            borderRadius: 8,
            background: "var(--mp-sys-color-surface-default)",
          }}
        >
          <div style={{ padding: "10px 12px", fontSize: 14, fontWeight: 500, lineHeight: "20px", color: "var(--mp-sys-color-content-secondary)" }}>
            {hue.label}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
            {steps.map(step => (
              <div
                key={`${hue.name}-${step}`}
                title={`--mp-${hue.name}-${step}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: 0,
                  height: 48,
                  fontSize: 12,
                  fontVariantNumeric: "tabular-nums",
                  color: "#fff",
                  textShadow: "0 0 2px rgba(0, 0, 0, 0.45)",
                  background: `var(--mp-${hue.name}-${step})`,
                }}
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
