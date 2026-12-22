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
      <MpButton size="sm" onClick={() => { setReason(""); setOpen(true); }}>Open guarded panel</MpButton>
      <MpPopup ref={popup} open={open} onOpenChange={setOpen} placement="bottom" aria-label="Confirm closing preferences" beforeClose={beforeClose}>
        {({ close, pending }) => (
          <section style={{ padding: 24 }}>
            <p role="status">Current close reason {reason}</p>
            <MpButton size="sm" disabled={pending} onClick={() => void close()}>Close popup</MpButton>{" "}
            <MpButton size="sm" disabled={pending} onClick={() => void popup.current?.close()}>Call close method</MpButton>{" "}
            <MpButton size="sm" disabled={pending} onClick={() => setOpen(false)}>Set open to false</MpButton>
            <div>
              <MpButton size="sm" disabled={!pending} onClick={() => decision.current?.(false)}>Deny and keep open</MpButton>{" "}
              <MpButton size="sm" disabled={!pending} onClick={() => decision.current?.(true)}>Allow closure</MpButton>
            </div>
          </section>
        )}
      </MpPopup>
    </section>
  );
}
