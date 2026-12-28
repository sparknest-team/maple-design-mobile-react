import type { CSSProperties } from "react";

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

export default function RowBasic() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <MpRow>
        <MpCol span={12}><div style={cellStyle}>12</div></MpCol>
        <MpCol span={12}><div style={softCellStyle}>12</div></MpCol>
      </MpRow>
      <MpRow>
        {[1, 2, 3].map(i => (
          <MpCol key={i} span={8}><div style={cellStyle}>8</div></MpCol>
        ))}
      </MpRow>
    </div>
  );
}
