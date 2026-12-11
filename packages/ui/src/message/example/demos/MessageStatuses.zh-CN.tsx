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
    const message = Message.loading("等待中...");
    const timer = window.setTimeout(() => {
      pending.current.delete(timer);
      message.close();
      Message.success("加载成功");
    }, 2000);
    pending.current.set(timer, message);
  }

  return <MpSpace direction="column" size={["3vmin", "4vmin"]}>
    <MpButton status="success" block onClick={() => Message.success("这是一条消息提示")}>成功</MpButton>
    <MpButton status="warning" block onClick={() => Message.warning("这是一条消息提示")}>警告</MpButton>
    <MpButton status="info" block onClick={() => Message.info("这是一条消息提示")}>信息</MpButton>
    <MpButton status="danger" block onClick={() => Message.error("这是一条消息提示")}>错误</MpButton>
    <MpButton status="primary" block onClick={load}>加载</MpButton>
    <MpButton status="default" block onClick={() => Message("普通提示")}>普通</MpButton>
  </MpSpace>;
}
