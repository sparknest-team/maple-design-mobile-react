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

const softCellStyle: CSSProperties = { ...cellStyle, opacity: 0.7 };

export default function ColSpan() {
  const [span, setSpan] = useState(8);
  const [offset, setOffset] = useState(4);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <span>Span</span>
        <MpRadioGroup value={span} aria-label="Span" onValueChange={value => setSpan(Number(value ?? 8))}>
          {[4, 8, 12].map(value => (
            <MpRadio key={value} value={value}>{value}</MpRadio>
          ))}
        </MpRadioGroup>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <span>Offset</span>
        <MpRadioGroup value={offset} aria-label="Offset" onValueChange={value => setOffset(Number(value ?? 4))}>
          {[0, 4, 8].map(value => (
            <MpRadio key={value} value={value}>{value}</MpRadio>
          ))}
        </MpRadioGroup>
      </div>
      <MpRow gutter={12}>
        <MpCol span={span} offset={offset}>
          <div style={cellStyle}>{span} / +{offset}</div>
        </MpCol>
        <MpCol span={4}>
          <div style={softCellStyle}>4</div>
        </MpCol>
      </MpRow>
    </div>
  );
}
