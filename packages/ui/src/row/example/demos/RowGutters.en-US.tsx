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

export default function RowGutters() {
  const [gap, setGap] = useState(16);
  const [vertical, setVertical] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <MpRadioGroup value={gap} onValueChange={value => setGap(Number(value ?? 16))}>
          {[0, 8, 16, 24].map(value => (
            <MpRadio key={value} value={value}>{value}px</MpRadio>
          ))}
        </MpRadioGroup>
        <MpSwitch value={vertical} aria-label="Vertical gutter" onValueChange={value => setVertical(Boolean(value))} />
        <span>Vertical gap</span>
      </div>
      <MpRow gutter={[gap, vertical ? gap : 0]}>
        {[1, 2, 3, 4, 5, 6].map(i => (
          <MpCol key={i} span={8}><div style={cellStyle}>{i}</div></MpCol>
        ))}
      </MpRow>
      <MpRow gutter={[{ xs: 8, md: 24 }, { xs: 8, md: 16 }]}>
        {[1, 2, 3, 4].map(i => (
          <MpCol key={i} span={12}><div style={softCellStyle}>Responsive gap</div></MpCol>
        ))}
      </MpRow>
    </div>
  );
}
