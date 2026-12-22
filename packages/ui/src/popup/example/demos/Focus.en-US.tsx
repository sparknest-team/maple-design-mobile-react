import { useState } from "react";

export default function Focus() {
  const [outer, setOuter] = useState(false);
  const [inner, setInner] = useState(false);
  return (
    <section>
      <MpButton size="sm" onClick={() => setOuter(true)}>Open delivery settings</MpButton>
      <MpPopup open={outer} onOpenChange={setOuter} aria-label="Delivery settings">
        {({ close }) => (
          <section style={{ padding: 24 }}>
            <label>Delivery note <MpInput editMode="direct" defaultValue="" /></label>
            <MpButton size="sm" onClick={() => setInner(true)}>Open delivery instructions</MpButton>
            <MpButton size="sm" onClick={() => void close()}>Close popup</MpButton>
            <MpPopup open={inner} onOpenChange={setInner} aria-label="Delivery instructions" placement="bottom">
              {({ close: dismiss }) => <section style={{ padding: 24 }}>
                <MpButton size="sm" onClick={() => void dismiss()}>Back to delivery settings</MpButton>
              </section>}
            </MpPopup>
          </section>
        )}
      </MpPopup>
    </section>
  );
}
