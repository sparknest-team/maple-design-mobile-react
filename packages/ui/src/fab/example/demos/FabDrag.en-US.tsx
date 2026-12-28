import { useState } from "react";

export default function FabDrag() {
  const [drag, setDrag] = useState(false);
  return (
    <>
      <MpSwitch
        aria-label="Drag"
        editMode="direct"
        value={drag}
        onValueChange={(value) => setDrag(value === true)}
      />
      <span style={{ marginLeft: 8 }}>Drag: {String(drag)}</span>
      <p style={{ margin: "8px 0", color: "var(--mp-sys-color-content-tertiary)", fontSize: 13 }}>
        Enable dragging inside the preview on touch screens. Disable to stop dragging.
      </p>
      <div
        style={{
          position: "relative",
          minHeight: 240,
          overflow: "hidden",
          border: "1px dashed var(--mp-sys-color-border-default)",
          borderRadius: 8,
          boxSizing: "content-box",
        }}
      >
        <MpFab popupContainer={false} drag={drag} />
      </div>
    </>
  );
}
