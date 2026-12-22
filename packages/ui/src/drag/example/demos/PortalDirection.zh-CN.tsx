import { useState } from "react";

export default function DragPortalDirection() {
  const [rtl, setRtl] = useState(true);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);

  return <section>
    <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>
      从右到左
    </MpCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      {target && <MpDrag popupContainer={target} style={{ position: "static", padding: 8, border: "1px solid currentColor" }}>
        <label>配送备注 <MpInput editMode="direct" defaultValue="收货时请联系我" /></label>
      </MpDrag>}
    </div>
    <div ref={setTarget} dir="ltr" />
  </section>;
}
