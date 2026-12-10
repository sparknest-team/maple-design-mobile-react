import { useEffect, useId, useRef } from "react";
import Message, { type MessageOptions } from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function MessageBasicService() {
  const updateId = useId();
  const handles = useRef(new Map<string | number, ReturnType<typeof Message>>());
  const timers = useRef(new Set<number>());
  const content = "This is a notification";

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
    show({ id: updateId, status: "info", content: "Updating...", duration: 0, resetOnUpdate: true });
    after(1000, () => show({ id: updateId, status: "success", content: "Updated", duration: 2000, resetOnUpdate: true }));
  }

  function load() {
    const message = show({ content: "Waiting...", loading: true, duration: 0 });
    after(2000, () => {
      message.close();
      show({ content: "Loaded", status: "success" });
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
      action: () => <MpButton size="sm" status="primary" onClick={() => handle.close()}>Close</MpButton> });
  }

  return <MpSpace direction="column" size={["3vmin", "4vmin"]}>
    <MpButton status="warning" block onClick={() => show({ content })}>Basic usage</MpButton>
    <MpButton status="warning" block onClick={() => show({ status: "info", content, icon: <MIconHeart style={{ paddingRight: 12 }} /> })}>Custom icon</MpButton>
    <MpButton status="warning" block onClick={() => show({ content, position: "bottom" })}>Position</MpButton>
    <MpButton status="warning" block onClick={() => show({ content, duration: 1000 })}>Display duration</MpButton>
    <MpButton status="warning" block onClick={() => show({ content, closable: true, duration: 0 })}>closable</MpButton>
    <MpButton status="warning" block onClick={update}>Update content</MpButton>
    <MpButton status="warning" block onClick={load}>Loading Persistent</MpButton>
    <MpButton status="warning" block onClick={multiple}>Multiple instances</MpButton>
    <MpButton status="warning" block onClick={withAction}>Custom action</MpButton>
  </MpSpace>;
}
