import { useRef, useState } from "react";
import type { DragInstance } from "@maple-design/ui-react/drag";

export default function DragBetweenContainers() {
  const drag = useRef<DragInstance>(null);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [external, setExternal] = useState(false);

  return <div>
    <div ref={setTarget} data-external-drag-container />
    <button type="button" disabled={!target} onMouseDown={event => event.preventDefault()}
      onClick={() => setExternal(current => !current)}>
      {external ? "Move to local container" : "Move to external container"}
    </button>
    <button type="button" onClick={() => drag.current?.reset()}>Reset position</button>
    <div style={{ position: "relative", height: 160, border: "1px solid currentColor" }}>
      <MpDrag ref={drag} popupContainer={external && target ? target : false}
        style={{ left: 16, bottom: 12, padding: 8, gap: 8, alignItems: "center", background: "#185c46", color: "white" }}>
        <span>Drag handle</span>
        <label>Note <input size={9} defaultValue="Bay 2" /></label>
      </MpDrag>
    </div>
  </div>;
}
