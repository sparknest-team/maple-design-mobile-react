import { useEffect, useId, useRef, useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageLifecycle() {
  const id = useId();
  const container = useRef<HTMLDivElement>(null);
  const handle = useRef<ReturnType<typeof Message> | null>(null);
  const release = useRef<(() => void) | null>(null);
  const [active, setActive] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [events, setEvents] = useState<string[]>([]);

  useEffect(() => () => {
    handle.current?.close();
    release.current?.();
  }, []);

  function record(event: string) {
    setEvents(previous => [...previous, event]);
  }

  function show() {
    if (!container.current || active || waiting) return;
    setEvents([]);
    setActive(true);
    handle.current = Message.info({
      id, duration: 0, popupContainer: container.current, closable: true,
      content: "Report generated", closeButtonAriaLabel: "Dismiss report message",
      onOpen: () => record("Opening"),
      onOpened: async () => {
        setWaiting(true);
        record("Opened, notification pending");
        await new Promise<void>(resolve => { release.current = resolve; });
        record("Notification finished");
      },
      onOpenChange: open => { if (!open) record("Dismissal requested"); },
      onClose: () => record("Closing"),
      onClosed: () => {
        setActive(false);
        record("Message removed");
      },
    });
  }

  return (
    <section aria-label="Message service lifecycle">
      <MpButton onClick={show} disabled={active || waiting}>Show report message</MpButton>{" "}
      <MpButton disabled={!waiting || active} onClick={() => {
        release.current?.();
        release.current = null;
        setWaiting(false);
      }}>Complete notification</MpButton>
      <div ref={container} style={{ position: "relative", minHeight: 72 }} />
      <p role="status">{events.join(" → ")}</p>
    </section>
  );
}
