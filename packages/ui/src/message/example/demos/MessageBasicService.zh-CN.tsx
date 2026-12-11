import { useEffect, useId, useRef } from "react";
import Message, { type MessageOptions } from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageBasicService() {
  const updateId = useId();
  const handles = useRef(new Map<string | number, ReturnType<typeof Message>>());
  const timers = useRef(new Set<number>());
  const content = "这是一条消息提示";

  useEffect(() => {
    const active = handles.current;
    const pending = timers.current;
    return () => {
      pending.forEach(timer => window.clearTimeout(timer));
      active.forEach(handle => handle.close());
    };
  }, []);

  const nextId = useRef(0);
  function show(options: MessageOptions) {
    const id = options.id ?? updateId + "-" + ++nextId.current;
    const handle = Message({ ...options, id, onClosed: () => handles.current.delete(id) });
    handles.current.set(id, handle);
    return handle;
  }

  function after(delay: number, callback: () => void) {
    const timer = window.setTimeout(() => {
      timers.current.delete(timer);
      callback();
    }, delay);
    timers.current.add(timer);
  }

  function update() {
    show({ id: updateId, status: "info", content: "更新中...", duration: 0, resetOnUpdate: true });
    after(1000, () => show({ id: updateId, status: "success", content: "更新完成", duration: 2000, resetOnUpdate: true }));
  }

  function load() {
    const message = show({ content: "等待中...", loading: true, duration: 0 });
    after(2000, () => {
      message.close();
      show({ content: "加载成功", status: "success" });
    });
  }

  function multiple() {
    const first = show({ content: "Message 1" });
    show({ status: "success", content: "Message 2" });
    show({ status: "warning", content: "Message 3" });
    after(1000, () => first.close());
  }

  function withAction() {
    const handle = show({ content: "Hello, Maple",
      action: () => <MpButton size="sm" status="primary" onClick={() => handle.close()}>关闭</MpButton> });
  }

  return <MpSpace direction="column" size={["3vmin", "4vmin"]}>
    <MpButton status="warning" block onClick={() => show({ content })}>基本使用</MpButton>
    <MpButton status="warning" block onClick={() => show({ status: "info", content, icon: <MIconHeart style={{ paddingRight: 12 }} /> })}>自定义图标</MpButton>
    <MpButton status="warning" block onClick={() => show({ content, position: "bottom" })}>位置</MpButton>
    <MpButton status="warning" block onClick={() => show({ content, duration: 1000 })}>显示时长</MpButton>
    <MpButton status="warning" block onClick={() => show({ content, closable: true, duration: 0 })}>可关闭</MpButton>
    <MpButton status="warning" block onClick={update}>更新内容</MpButton>
    <MpButton status="warning" block onClick={load}>Loading 常驻</MpButton>
    <MpButton status="warning" block onClick={multiple}>多实例</MpButton>
    <MpButton status="warning" block onClick={withAction}>自定义操作</MpButton>
  </MpSpace>;
}
