import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

function report(action: "confirm" | "cancel" | "close" | void) {
  if (action === "confirm") Message.success("confirm");
  if (action === "cancel") Message.error("cancel");
  if (action === "close") Message.info("close");
}

export default function Confirm() {
  const [open, setOpen] = useState(false);
  async function confirm(danger: boolean) {
    const action = await MpDialog.confirm(danger
      ? { title: "危险操作", message: "删除后无法恢复，确定继续吗？", confirmButtonText: "删除",
          confirmButtonProps: { variant: "default", status: "danger" } }
      : { title: "确认操作", message: "确定要执行此操作吗？" });
    report(action);
  }
  return (
    <>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => confirm(false)}>确认对话框</MpButton>
      <MpButton status="danger" block style={{ marginBottom: 11 }} onClick={() => confirm(true)}>危险操作确认</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>组件调用</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} status="warning" title="确认操作" message="确定要执行此操作吗？" />
    </>
  );
}
