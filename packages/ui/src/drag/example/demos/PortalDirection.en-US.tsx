import { useState } from "react";

export default function DragPortalDirection() {
  const [rtl, setRtl] = useState(true);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);

  return <section>
    <button type="button" onClick={() => setRtl(current => !current)}>
      {rtl ? "Switch to left-to-right" : "Switch to right-to-left"}
    </button>
    <div dir={rtl ? "rtl" : "ltr"}>
      {target && <MpDrag popupContainer={target} style={{ position: "static", padding: 8, border: "1px solid currentColor" }}>
        <label>Delivery note <input defaultValue="Call me on arrival" /></label>
      </MpDrag>}
    </div>
    <div ref={setTarget} dir="ltr" />
  </section>;
}
