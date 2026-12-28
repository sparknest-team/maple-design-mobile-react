import { useState } from "react";

export default function FabDrag() {
  const [drag, setDrag] = useState(false);
  return (
    <>
      <MpSwitch
        aria-label="拖拽"
        editMode="direct"
        value={drag}
        onValueChange={(value) => setDrag(value === true)}
      />
      <span style={{ marginLeft: 8 }}>拖拽: {String(drag)}</span>
      <p style={{ margin: "8px 0", color: "var(--mp-sys-color-content-tertiary)", fontSize: 13 }}>
        开启后可用触摸在预览区内拖动按钮；关闭后停止拖动。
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
