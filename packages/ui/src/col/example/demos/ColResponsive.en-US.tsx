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

export default function ColResponsive() {
  return (
    <div>
      <p style={{ margin: "0 0 12px" }}>xs → sm (576px) → md (768px). Hidden columns return at larger breakpoints.</p>
      <MpRow gutter={[12, 12]}>
        <MpCol xs={24} sm={12} md={8}><div style={cellStyle}>24 / 12 / 8</div></MpCol>
        <MpCol xs={0} sm={12} md={8}><div style={softCellStyle}>Hidden / 12 / 8</div></MpCol>
        <MpCol span={8} xs={{ span: 20, offset: 4, order: 2 }} md={{ span: 8, offset: 0, order: 0 }}>
          <div style={cellStyle}>Reset offset / order</div>
        </MpCol>
      </MpRow>
    </div>
  );
}
