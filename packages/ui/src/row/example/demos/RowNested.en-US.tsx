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

export default function RowNested() {
  return (
    <div>
      <MpRow gutter={24}>
        <MpCol span={16}>
          <MpRow gutter={8}>
            <MpCol span={12}><div style={cellStyle}>Inner 12</div></MpCol>
            <MpCol span={12}><div style={softCellStyle}>Inner 12</div></MpCol>
          </MpRow>
        </MpCol>
        <MpCol span={8}><div style={cellStyle}>Outer 8</div></MpCol>
      </MpRow>
    </div>
  );
}
