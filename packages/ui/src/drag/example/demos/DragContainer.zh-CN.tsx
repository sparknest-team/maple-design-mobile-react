import { useRef, useState } from "react";
import type { DragInstance } from "@maple-design/ui-react/drag";

export default function DragBetweenContainers() {
  const drag = useRef<DragInstance>(null);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [external, setExternal] = useState(false);

  return <div>
    <div ref={setTarget} data-external-drag-container />
    <MpButton size="sm" disabled={!target} onMouseDown={event => event.preventDefault()}
      onClick={() => setExternal(current => !current)}>
      {external ? "移回本地容器" : "移到外部容器"}
    </MpButton>
    <MpButton size="sm" onClick={() => drag.current?.reset()}>重置位置</MpButton>
    <div style={{ position: "relative", height: 160, border: "1px solid currentColor" }}>
      <MpDrag ref={drag} popupContainer={external && target ? target : false}
        style={{ left: 16, bottom: 12, padding: 8, gap: 8, alignItems: "center", background: "#185c46", color: "white" }}>
        <span>拖动把手</span>
        <label>备注 <MpInput editMode="direct" size="xs" style={{ width: 96 }} defaultValue="月台 2" /></label>
      </MpDrag>
    </div>
  </div>;
}
