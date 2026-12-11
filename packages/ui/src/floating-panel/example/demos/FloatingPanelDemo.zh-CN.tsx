import { useState } from "react";

export default function DeliveryDetails() {
  const [height, setHeight] = useState(72);
  const [rightToLeft, setRightToLeft] = useState(false);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  return <section>
    <label>
      <input type="checkbox" checked={rightToLeft} onChange={event => setRightToLeft(event.currentTarget.checked)} />
      从右向左排列
    </label>
    <div style={{position:"relative", height:220, overflow:"hidden", border:"1px solid currentColor"}}>
      <div ref={setTarget} dir="ltr" />
      <div dir={rightToLeft ? "rtl" : "ltr"}>
        <MpFloatingPanel popupContainer={target ?? false} style={{position:"absolute"}} anchors={[72, 192]}
          value={height} onChange={setHeight} aria-label="配送详情" role="region">
          <strong>配送详情</strong><p>请将包裹放在前台。</p>
        </MpFloatingPanel>
      </div>
    </div>
    <p>面板高度 <output>{height} px</output></p>
  </section>;
}
