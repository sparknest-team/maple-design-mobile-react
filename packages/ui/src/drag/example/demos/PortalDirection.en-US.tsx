import { useState } from "react";

export default function DragPortalDirection() {
  const [rtl, setRtl] = useState(true);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);

  return <section>
    <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>
      Right to left
    </MpCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      {target && <MpDrag popupContainer={target} style={{ position: "static", padding: 8, border: "1px solid currentColor" }}>
        <label>Delivery note <MpInput editMode="direct" defaultValue="Call me on arrival" /></label>
      </MpDrag>}
    </div>
    <div ref={setTarget} dir="ltr" />
  </section>;
}
