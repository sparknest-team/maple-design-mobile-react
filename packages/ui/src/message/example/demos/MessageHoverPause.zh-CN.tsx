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
        id, content: "悬停这条消息可暂停计时。",
        duration: 2100, pauseOnHover: true, resetOnUpdate: true, closable: true,
        closeButtonAriaLabel: "关闭计时消息",
      });
    }}>试用悬停暂停</MpButton>
  );
}
