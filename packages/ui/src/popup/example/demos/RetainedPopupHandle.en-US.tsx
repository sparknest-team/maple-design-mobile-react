import { useRef, useState } from "react";
import type { PopupInstance } from "@maple-design/ui-react/popup";

export default function RetainedPopupHandle() {
  const popup = useRef<PopupInstance>(null);
  const previous = useRef<PopupInstance | null>(null);
  const [mounted, setMounted] = useState(false);
  const [detached, setDetached] = useState(false);
  const [accepted, setAccepted] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<boolean | null>(null);
  const [notifications, setNotifications] = useState(0);

  return (
    <section>
      <button type="button" onClick={() => {
        previous.current = null;
        setAccepted(null);
        setDetached(false);
        setNotifications(0);
        setLoading(false);
        setPending(null);
        setMounted(true);
      }}>Mount the delivery sheet</button>{" "}
      <button type="button" disabled={!detached} onClick={async () => {
        if (previous.current) setAccepted(await previous.current.close());
      }}>Call the previous close handle</button>
      <p>
        <output>{accepted === null ? "No call yet" : accepted ? "Close accepted" : "Close rejected"}</output>
        {" · Close notifications "}{notifications}
      </p>
      {mounted && (
        <MpPopup ref={popup} defaultOpen loading={loading} placement="bottom" aria-label="Temporary delivery sheet"
          onOpenChange={open => {
            if (!open) {
              setNotifications(count => count + 1);
              setMounted(false);
            }
          }}>
          <div style={{ padding: 24 }}>
            <p>Unmount the sheet, then call the saved close handle.</p>
            <button type="button" onClick={() => { previous.current = popup.current; }}>Save popup instance</button>
            <button type="button" aria-pressed={loading} onClick={() => setLoading(value => !value)}>Toggle loading</button>
            <button type="button" onClick={() => setPending(previous.current?.pending ?? null)}>Read saved instance status</button>
            <output aria-live="polite">{pending === null ? "Status unread" : pending ? "Pending" : "Idle"}</output>
            <button type="button" onClick={() => {
              previous.current = popup.current;
              setDetached(true);
              setMounted(false);
            }}>Unmount the delivery sheet</button>
          </div>
        </MpPopup>
      )}
    </section>
  );
}
