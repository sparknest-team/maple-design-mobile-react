import { useEffect, useId, useRef } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageHoverPause() {
  const id = useId();
  const handle = useRef<ReturnType<typeof Message> | undefined>(undefined);
  useEffect(() => () => handle.current?.close(), []);
  return (
    <MpButton onClick={() => {
      handle.current = Message.info({
        id, content: "Hover over this message to pause its timer.",
        duration: 2100, pauseOnHover: true, resetOnUpdate: true, closable: true,
        closeButtonAriaLabel: "Dismiss timed message",
      });
    }}>Try a timed message</MpButton>
  );
}
