import type { CSSProperties } from "react";

const motionStyle = {
  "--mp-ripple-expand-duration": "600ms",
  "--mp-ripple-fade-duration": "800ms",
  position: "relative",
  maxWidth: "100%",
  height: "auto",
  whiteSpace: "normal",
  overflow: "hidden",
  padding: 16,
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-default)",
  border: "1px solid var(--mp-sys-color-border-default)",
} as CSSProperties;

export default function RippleMotionToken() {
  return (
    <MpRipple>
      {(ref) => (
        <div ref={ref} role="button" tabIndex={0} style={motionStyle}>
          600ms expansion / 800ms fading — Enter or Space
        </div>
      )}
    </MpRipple>
  );
}
