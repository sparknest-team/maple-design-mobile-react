import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function DraftNotifications() {
  const [open, setOpen] = useState(false);
  return <section>
    <MpButton onClick={() => Message.info({
      content: "Hover over this message to pause its timer", duration: 3000, pauseOnHover: true,
    })}>Try hover to pause</MpButton>
    <MpButton onClick={() => setOpen(true)}>Preview notification</MpButton>
    <Message.Component open={open} onOpenChange={setOpen} popupContainer={false} overlay loading variant="standard"
      content="Previewing this draft" status="primary" duration={0} closable closeButtonAriaLabel="Dismiss notification" />
    <MpButton onClick={() => Message.success({
      id: "draft-saved", content: "Draft saved", duration: 5000,
      closable: true, closeButtonAriaLabel: "Dismiss notification", resetOnUpdate: true,
    })}>Save draft</MpButton>
  </section>;
}
