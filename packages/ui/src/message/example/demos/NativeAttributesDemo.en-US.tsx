import { useId, useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function NativeAttributesDemo() {
  const id = useId();
  const [updated, setUpdated] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [open, setOpen] = useState(true);

  return (
    <section aria-label="Native message attributes">
      <MpButton onClick={() => { setUpdated(true); setOpen(true); }}>
        Update message description
      </MpButton>
      <span id={id}>{updated ? "Save complete" : "Save status"}</span>
      <Message.Component
        open={open}
        onOpenChange={setOpen}
        popupContainer={false}
        id={id + "-message"}
        aria-labelledby={id}
        aria-live="polite"
        style={{ outline: updated ? "2px solid currentColor" : undefined }}
        onClick={() => setClicks(count => count + 1)}
        duration={0}
        closable
        closeButtonAriaLabel="Dismiss message"
      >
        The record was saved
      </Message.Component>
      <p>Message clicks {clicks}</p>
    </section>
  );
}
