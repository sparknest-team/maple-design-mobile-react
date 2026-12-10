import { useEffect, useRef } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageStatuses() {
  const pending = useRef(new Map<number, ReturnType<typeof Message>>());
  useEffect(() => {
    const messages = pending.current;
    return () => {
      for (const [timer, message] of messages) {
        window.clearTimeout(timer);
        message.close();
      }
      messages.clear();
    };
  }, []);

  function load() {
    const message = Message.loading("Waiting...");
    const timer = window.setTimeout(() => {
      pending.current.delete(timer);
      message.close();
      Message.success("Loaded");
    }, 2000);
    pending.current.set(timer, message);
  }

  return <MpSpace direction="column" size={["3vmin", "4vmin"]}>
    <MpButton status="success" block onClick={() => Message.success("This is a notification")}>Success</MpButton>
    <MpButton status="warning" block onClick={() => Message.warning("This is a notification")}>Warning</MpButton>
    <MpButton status="info" block onClick={() => Message.info("This is a notification")}>Information</MpButton>
    <MpButton status="danger" block onClick={() => Message.error("This is a notification")}>Error</MpButton>
    <MpButton status="primary" block onClick={load}>Load</MpButton>
    <MpButton status="default" block onClick={() => Message("Standard message")}>Normal</MpButton>
  </MpSpace>;
}
