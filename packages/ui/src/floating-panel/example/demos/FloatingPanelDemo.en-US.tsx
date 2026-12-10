import { useState } from "react";

export default function DeliveryDetails() {
  const [height, setHeight] = useState(72);
  const [rightToLeft, setRightToLeft] = useState(false);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  return <section>
    <label>
      <input type="checkbox" checked={rightToLeft} onChange={event => setRightToLeft(event.currentTarget.checked)} />
      Right-to-left layout
    </label>
    <div style={{position:"relative", height:220, overflow:"hidden", border:"1px solid currentColor"}}>
      <div ref={setTarget} dir="ltr" />
      <div dir={rightToLeft ? "rtl" : "ltr"}>
        <MpFloatingPanel popupContainer={target ?? false} style={{position:"absolute"}} anchors={[72, 192]}
          value={height} onChange={setHeight} aria-label="Delivery details" role="region">
          <strong>Delivery details</strong><p>Leave the parcel at reception.</p>
        </MpFloatingPanel>
      </div>
    </div>
    <p>Panel height <output>{height} px</output></p>
  </section>;
}
