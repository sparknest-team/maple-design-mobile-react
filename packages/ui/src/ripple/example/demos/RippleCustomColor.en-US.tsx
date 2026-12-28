import type { CSSProperties } from "react";

const blockStyle: CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: 100,
  userSelect: "none",
  cursor: "pointer",
  WebkitTapHighlightColor: "transparent",
  backgroundColor: "var(--mp-sys-color-fill-default)",
  boxShadow:
    "0 3px 1px -2px var(--mp-shadow-key-umbra-opacity), 0 2px 2px 0 var(--mp-shadow-key-penumbra-opacity), 0 1px 5px 0 var(--mp-shadow-key-ambient-opacity)",
  transition: "background-color 0.25s",
};

export default function RippleCustomColor() {
  return (
    <MpRipple color="var(--mp-sys-color-status-warning)">
      {(ref) => (
        <div ref={ref} style={blockStyle}>
          Click
        </div>
      )}
    </MpRipple>
  );
}
