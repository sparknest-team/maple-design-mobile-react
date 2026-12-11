import type { CSSProperties } from "react";

const itemStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

export default function IconMotion() {
  return (
    <MpSpace wrap align="center" size={32}>
      <div style={itemStyle}>
        <MpIcon size={32} rotate={90}>
          <MIconArrowRight />
        </MpIcon>
        <span>rotate="90"</span>
      </div>
      <div style={itemStyle}>
        <MpIcon size={32} spin>
          <MIconRefresh />
        </MpIcon>
        <span>spin</span>
      </div>
      <div style={itemStyle}>
        <MIconRefresh size={32} rotate={45} spin />
        <span>Standalone SVG: rotate + spin</span>
      </div>
    </MpSpace>
  );
}
