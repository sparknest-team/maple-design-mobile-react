export default function DragAttraction() {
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
        style={{ left: 16, top: 16 }}
        boundary={{ top: 12, right: 12, bottom: 12, left: 12 }}
      >
        <MpButton status="primary">水平吸附</MpButton>
      </MpDrag>
      <MpDrag
        attraction="y"
        popupContainer={false}
        style={{ left: 132, top: 88 }}
        boundary={{ top: 12, right: 12, bottom: 12, left: 12 }}
      >
        <MpButton status="primary">垂直吸附</MpButton>
      </MpDrag>
    </div>
  );
}
