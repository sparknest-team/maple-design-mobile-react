import { useCallback, useRef, useState } from "react";
import type { PopupBeforeClose, PopupInstance } from "@maple-design/ui-react/popup";

export default function Guard() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const decision = useRef<((allow: boolean) => void) | null>(null);
  const popup = useRef<PopupInstance>(null);
  const beforeClose = useCallback<PopupBeforeClose>(({ reason }, done, { signal }) => {
    setReason(reason);
    decision.current = value => { decision.current = null; done(value); };
    signal.addEventListener("abort", () => { decision.current = null; }, { once: true });
  }, []);
  return (
    <section>
      <button type="button" onClick={() => { setReason(""); setOpen(true); }}>Open guarded panel</button>
      <MpPopup ref={popup} open={open} onOpenChange={setOpen} placement="bottom" aria-label="Confirm closing preferences" beforeClose={beforeClose}>
        {({ close, pending }) => (
          <section style={{ padding: 24 }}>
            <p role="status">Current close reason {reason}</p>
            <button type="button" disabled={pending} onClick={() => void close()}>Close popup</button>{" "}
            <button type="button" disabled={pending} onClick={() => void popup.current?.close()}>Call close method</button>{" "}
            <button type="button" disabled={pending} onClick={() => setOpen(false)}>Set open to false</button>
            <div>
              <button type="button" disabled={!pending} onClick={() => decision.current?.(false)}>Deny and keep open</button>{" "}
              <button type="button" disabled={!pending} onClick={() => decision.current?.(true)}>Allow closure</button>
            </div>
          </section>
        )}
      </MpPopup>
    </section>
  );
}
