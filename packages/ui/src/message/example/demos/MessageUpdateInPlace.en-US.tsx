import { useEffect, useId, useRef } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageUpdateInPlace() {
  const id = useId();
  const handle = useRef<ReturnType<typeof Message> | undefined>(undefined);
  useEffect(() => () => handle.current?.close(), []);
  return (
    <section style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
      <MpButton onClick={() => {
        handle.current = Message.loading({ id, content: "Preparing report", duration: 0 });
      }}>Prepare report</MpButton>
      <MpButton onClick={() => {
        handle.current = Message.success({ id, loading: false, content: "Report ready", duration: 0, closable: true,
          closeButtonAriaLabel: "Dismiss report message" });
      }}>Mark report ready</MpButton>
      <MpButton onClick={() => handle.current?.close()}>Close report status</MpButton>
    </section>
  );
}
