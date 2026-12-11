import { useState } from "react";
import { createPortal } from "react-dom";

export default function ExternalAction() {
  const [enabled, setEnabled] = useState(false);
  const [showWindow, setShowWindow] = useState(false);
  const [actions, setActions] = useState<HTMLDivElement | null>(null);
  const button = actions && createPortal(
    <MpButton aria-expanded={showWindow} onClick={() => setShowWindow(open => !open)}>查看配送时段</MpButton>,
    actions,
  );
  return <div style={{ display: "grid", justifyItems: "start", gap: 8 }}>
    <MpSwitch editMode="direct" aria-label="配送提醒" value={enabled}
      onValueChange={next => setEnabled(next === true)} checkedText="开启" uncheckedText="关闭"
      checkedIcon={button} uncheckedIcon={button} />
    <div ref={setActions} />
    {showWindow && <p>配送时段为 14:00 至 18:00。</p>}
  </div>;
}
