import { useRef } from "react";
import type { DragInstance } from "@maple-design/ui-react/drag";

export default function DragReset() {
  const drag = useRef<DragInstance>(null);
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
        ref={drag}
        attraction="xy"
        popupContainer={false}
        style={{ right: 16, bottom: 16 }}
        boundary={{ top: 12, right: 12, bottom: 12, left: 12 }}
      >
        <MpButton status="primary">Drag me first</MpButton>
      </MpDrag>
      <MpButton variant="outline" onClick={() => drag.current?.reset()}>
        Reset position
      </MpButton>
    </div>
  );
}
