import { useState } from "react";

export default function Focus() {
  const [outer, setOuter] = useState(false);
  const [inner, setInner] = useState(false);
  return (
    <section>
      <button type="button" onClick={() => setOuter(true)}>Open delivery settings</button>
      <MpPopup open={outer} onOpenChange={setOuter} aria-label="Delivery settings">
        {({ close }) => (
          <section style={{ padding: 24 }}>
            <label>Delivery note <input defaultValue="" /></label>
            <button type="button" onClick={() => setInner(true)}>Open delivery instructions</button>
            <button type="button" onClick={() => void close()}>Close popup</button>
            <MpPopup open={inner} onOpenChange={setInner} aria-label="Delivery instructions" placement="bottom">
              {({ close: dismiss }) => <section style={{ padding: 24 }}>
                <button type="button" onClick={() => void dismiss()}>Back to delivery settings</button>
              </section>}
            </MpPopup>
          </section>
        )}
      </MpPopup>
    </section>
  );
}
