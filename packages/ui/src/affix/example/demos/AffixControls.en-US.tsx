import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { AffixInstance } from "@maple-design/ui-react/affix";

export default function AffixControls() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const affix = useRef<AffixInstance>(null);
  const [disabled, setDisabled] = useState(false);
  const [cssMode, setCssMode] = useState(false);
  const [height, setHeight] = useState(40);
  const [updates, setUpdates] = useState(0);

  async function changeLayout() {
    flushSync(() => setHeight(previous => previous === 40 ? 100 : 40));
    await affix.current?.updatePosition();
    setUpdates(previous => previous + 1);
  }

  return (
    <>
      <MpSpace wrap size="12px" style={{ marginBottom: 12 }}>
        <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disabled</MpCheckbox>
        <MpCheckbox checked={cssMode} onValueChange={next => setCssMode(next === true)}>CSS sticky</MpCheckbox>
        <MpButton onClick={changeLayout}>Change layout and update position</MpButton>
      </MpSpace>
      <p aria-live="polite">Position updates: {updates}</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="Scrollable example" style={{ boxSizing: "content-box", height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ boxSizing: "content-box", minHeight: 600, padding: 16 }}>
          <div style={{ height }} />
          <MpAffix ref={affix} target={target ?? undefined} disabled={disabled} cssMode={cssMode} offsetTop={12} zIndex={2}>
            <MpButton status="primary">Scroll to pin</MpButton>
          </MpAffix>
        </div>
      </div>
    </>
  );
}
