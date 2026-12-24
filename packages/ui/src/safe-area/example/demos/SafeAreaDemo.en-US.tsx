import { useState, type CSSProperties } from "react";

const stripe = "repeating-linear-gradient(135deg, var(--mp-sys-color-surface-muted) 0 6px, var(--mp-sys-color-border-default) 6px 12px)";
const surfaceStyle: CSSProperties = {
  margin: 0,
  padding: 16,
  background: "var(--mp-sys-color-surface-default)",
};

export default function SafeAreaDemo() {
  const [bottom, setBottom] = useState(24);
  const [consume, setConsume] = useState(true);

  return (
    <section aria-label="Bottom safe area and nesting">
      <div style={{ display: "grid", gap: 12 }}>
        <label style={{ display: "grid", gap: 8 }}>
          Bottom inset (CSS px)
          <MpInputNumber
            editMode="direct"
            aria-label="Bottom inset"
            min={0}
            max={80}
            value={bottom}
            onValueChange={value => setBottom(Math.max(0, Math.min(80, Number(value) || 0)))}
          />
        </label>
        <MpCheckbox checked={consume} onValueChange={next => setConsume(next === true)}>
          Prevent duplicate nested padding
        </MpCheckbox>
      </div>
      <p>Stripes show safe-area padding. Set the inset to zero or disable nested protection to compare.</p>
      <MpSafeArea
        edges={["bottom"]}
        insets={{ bottom }}
        consume={consume}
        style={{
          background: stripe,
          border: "1px solid var(--mp-sys-color-border-default)",
          borderRadius: "var(--mp-sys-radius-md)",
          overflow: "hidden",
        }}
      >
        <div>
          <p style={surfaceStyle}>Page content</p>
          <MpSafeArea edges={["bottom"]} style={{ background: stripe }}>
            <div style={surfaceStyle}>
              <MpButton status="primary" block>Bottom actions</MpButton>
            </div>
          </MpSafeArea>
        </div>
      </MpSafeArea>
      <p role="status">Outer {bottom}px · Nested {consume ? 0 : bottom}px</p>
    </section>
  );
}
