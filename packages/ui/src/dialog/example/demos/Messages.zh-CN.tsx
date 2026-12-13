import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const examples = [
  { type: "info", label: "Info", title: "信息提示", message: "这是一条普通的信息提示。" },
  { type: "success", label: "Success", title: "成功提示", message: "操作已成功完成。" },
  { type: "warning", label: "Warning", title: "警告提示", message: "请确认后再继续操作。" },
  { type: "error", label: "Error", title: "错误提示", message: "发生错误，请稍后重试。" },
] as const;

export default function Messages() {
  const [open, setOpen] = useState(false);
  const warning = examples[2];
  return (
    <>
      {examples.map(({ type, label, title, message }) => (
        <MpButton key={type} block status="primary" style={{ marginBottom: 11 }}
          onClick={() => MpDialog[type]({ title, message })}>{label}</MpButton>
      ))}
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>组件调用</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} status="warning" title={warning.title} message={warning.message}
        onClickOverlay={() => Message.info("click-overlay")} />
    </>
  );
}
