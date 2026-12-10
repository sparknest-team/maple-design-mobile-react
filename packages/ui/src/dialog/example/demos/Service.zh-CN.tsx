import { useEffect, useRef } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const message = "兰亭临帖 行书如行云流水";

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
    const dialog = MpDialog.open({ title: "打开对话框", message });
    const timer = setTimeout(() => {
      updates.current.delete(timer);
      dialog.update({ title: "修改标题" });
    }, 600);
    updates.current.add(timer);
  }
  return (
    <>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.open(message)}>基本使用</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.open({ title: "兰亭序", message, onConfirm: () => Message.success("confirm") })}>打开对话框</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={updateTitle}>动态更新</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={async () => report(await MpDialog.open(message))}>处理用户行为</MpButton>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.open({ message, confirmButton: false, cancelButton: false, footer: () => null })}>隐藏按钮</MpButton>
    </>
  );
}
