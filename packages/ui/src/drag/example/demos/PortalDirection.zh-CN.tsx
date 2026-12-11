import { useState } from "react";

export default function DragPortalDirection() {
  const [rtl, setRtl] = useState(true);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);

  return <section>
    <button type="button" onClick={() => setRtl(current => !current)}>
      {rtl ? "切换为从左到右" : "切换为从右到左"}
    </button>
    <div dir={rtl ? "rtl" : "ltr"}>
      {target && <MpDrag popupContainer={target} style={{ position: "static", padding: 8, border: "1px solid currentColor" }}>
        <label>配送备注 <input defaultValue="收货时请联系我" /></label>
      </MpDrag>}
    </div>
    <div ref={setTarget} dir="ltr" />
  </section>;
}
