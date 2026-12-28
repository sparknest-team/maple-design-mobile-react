export default function DragBoundary() {
  return (
    <div
      style={{
        position: "relative",
        height: 180,
        boxSizing: "content-box",
        overflow: "hidden",
        border: "1px dashed var(--mp-sys-color-border-default)",
        borderRadius: 8,
      }}
    >
      <MpDrag
        attraction="x"
        popupContainer={false}
        style={{ left: 24, top: 24 }}
        boundary={{ top: 24, right: 24, bottom: 24, left: 24 }}
      >
        <MpButton status="primary">Distance from edge 24px</MpButton>
      </MpDrag>
    </div>
  );
}
