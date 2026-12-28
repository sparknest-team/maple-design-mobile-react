import { useState, type CSSProperties } from "react";

const cellStyle: CSSProperties = {
  boxSizing: "border-box",
  padding: 12,
  minWidth: 0,
  borderRadius: 4,
  background: "var(--mp-sys-color-action-primary)",
  color: "var(--mp-color-white)",
  textAlign: "center",
  overflowWrap: "anywhere",
};

export default function ColOrder() {
  const [reverse, setReverse] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <MpSwitch value={reverse} aria-label="Reverse order" onValueChange={value => setReverse(Boolean(value))} />
        <span>Reverse order</span>
      </div>
      <MpRow gutter={12}>
        {[1, 2, 3].map(i => (
          <MpCol key={i} span={8} order={reverse ? 3 - i : 0}>
            <div style={cellStyle}>{i}</div>
          </MpCol>
        ))}
      </MpRow>
    </div>
  );
}
