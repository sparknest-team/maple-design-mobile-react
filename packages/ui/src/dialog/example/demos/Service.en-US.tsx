import { useEffect, useRef } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const message = "Calligraphy practice Flowing brushwork";

function report(action: "confirm" | "cancel" | "close" | void) {
  if (action === "confirm") Message.success("confirm");
  if (action === "cancel") Message.error("cancel");
  if (action === "close") Message.info("close");
}

export default function Service() {
  const updates = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const timers = updates.current;
    return () => { for (const timer of timers) clearTimeout(timer); };
  }, []);

  function updateTitle() {
    const dialog = MpDialog.open({ title: "Open dialog", message });
    const timer = setTimeout(() => {
      updates.current.delete(timer);
      dialog.update({ title: "Custom title" });
    }, 600);
    updates.current.add(timer);
  }
  return (
    <>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.open(message)}>Basic usage</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.open({ title: "Orchid Pavilion Preface", message, onConfirm: () => Message.success("confirm") })}>Open dialog</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={updateTitle}>Live update</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={async () => report(await MpDialog.open(message))}>Handle user actions</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.open({ message, confirmButton: false, cancelButton: false, footer: () => null })}>Hide button</MpButton>
    </>
  );
}
