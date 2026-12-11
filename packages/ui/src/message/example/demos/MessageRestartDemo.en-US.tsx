import { useRef, useState } from "react";
import { Message, type MessageInstance } from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageRestartDemo() {
  const message = useRef<MessageInstance>(null);
  const [open, setOpen] = useState(false);
  const [restartCount, setRestartCount] = useState(0);

  function restart() {
    message.current?.restartTimer();
    setRestartCount(count => count + 1);
  }

  return (
    <section>
      <MpButton disabled={open} onClick={() => { setRestartCount(0); setOpen(true); }}>Show save message</MpButton>
      <MpButton disabled={!open} onClick={restart}>Restart countdown</MpButton>
      <p role="status">Restarts {restartCount}</p>
      <Message.Component ref={message} open={open} onOpenChange={setOpen} popupContainer={false}
        duration={4000} resetOnUpdate closable closeButtonAriaLabel="Close save message">
        Draft saved
      </Message.Component>
    </section>
  );
}
