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
        handle.current = Message.loading({ id, content: "正在准备报告", duration: 0 });
      }}>开始准备报告</MpButton>
      <MpButton onClick={() => {
        handle.current = Message.success({ id, loading: false, content: "报告已就绪", duration: 0, closable: true,
          closeButtonAriaLabel: "关闭报告消息" });
      }}>完成准备</MpButton>
      <MpButton onClick={() => handle.current?.close()}>关闭报告状态</MpButton>
    </section>
  );
}
