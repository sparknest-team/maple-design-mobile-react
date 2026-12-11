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
        <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用</MpCheckbox>
        <MpCheckbox checked={cssMode} onValueChange={next => setCssMode(next === true)}>CSS 粘性定位</MpCheckbox>
        <MpButton onClick={changeLayout}>改变布局并更新位置</MpButton>
      </MpSpace>
      <p aria-live="polite">位置更新次数：{updates}</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="示例滚动区域" style={{ boxSizing: "content-box", height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ boxSizing: "content-box", minHeight: 600, padding: 16 }}>
          <div style={{ height }} />
          <MpAffix ref={affix} target={target ?? undefined} disabled={disabled} cssMode={cssMode} offsetTop={12} zIndex={2}>
            <MpButton status="primary">滚动后固定</MpButton>
          </MpAffix>
        </div>
      </div>
    </>
  );
}
