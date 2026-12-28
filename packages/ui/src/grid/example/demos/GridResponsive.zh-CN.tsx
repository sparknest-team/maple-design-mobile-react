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

export default function GridResponsive() {
  return (
    <div>
      <p style={{ margin: "0 0 12px" }}>xs: 1 列 · sm: 2 列 · md: 4 列</p>
      <MpGrid
        cols={{ xs: 1, sm: 2, md: 4 }}
        colGap={{ xs: 8, md: 16 }}
        rowGap={{ xs: 8, md: 16 }}
        role="group"
        aria-label="响应式网格"
      >
        <MpGrid.Item span={{ xs: 1, md: 2 }} style={cellStyle}>响应式跨列</MpGrid.Item>
        {[1, 2, 3, 4, 5, 6].map(item => (
          <MpGrid.Item key={item} style={softCellStyle}>{item}</MpGrid.Item>
        ))}
      </MpGrid>
    </div>
  );
}
