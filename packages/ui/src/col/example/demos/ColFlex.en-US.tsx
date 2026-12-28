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

export default function ColFlex() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <MpRow gutter={12}>
        <MpCol flex={1}><div style={cellStyle}>1</div></MpCol>
        <MpCol flex={2}><div style={softCellStyle}>2</div></MpCol>
      </MpRow>
      <MpRow gutter={12} wrap={false}>
        <MpCol flex="100px"><div style={cellStyle}>100px</div></MpCol>
        <MpCol flex="auto"><div style={softCellStyle}>auto</div></MpCol>
      </MpRow>
    </div>
  );
}
