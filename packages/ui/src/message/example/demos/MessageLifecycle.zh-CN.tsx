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
      content: "报告已生成", closeButtonAriaLabel: "关闭报告消息",
      onOpen: () => record("开始显示"),
      onOpened: async () => {
        setWaiting(true);
        record("已显示，通知处理中");
        await new Promise<void>(resolve => { release.current = resolve; });
        record("通知已完成");
      },
      onOpenChange: open => { if (!open) record("收到关闭请求"); },
      onClose: () => record("开始关闭"),
      onClosed: () => {
        setActive(false);
        record("消息已移除");
      },
    });
  }

  return (
    <section aria-label="消息服务生命周期">
      <MpButton onClick={show} disabled={active || waiting}>显示报告消息</MpButton>{" "}
      <MpButton disabled={!waiting || active} onClick={() => {
        release.current?.();
        release.current = null;
        setWaiting(false);
      }}>完成通知</MpButton>
      <div ref={container} style={{ position: "relative", minHeight: 72 }} />
      <p role="status">{events.join(" → ")}</p>
    </section>
  );
}
