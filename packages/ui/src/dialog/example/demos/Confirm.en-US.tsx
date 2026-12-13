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
      ? { title: "Destructive action", message: "Deletion is permanent. Continue??", confirmButtonText: "Remove",
          confirmButtonProps: { variant: "default", status: "danger" } }
      : { title: "Confirm action", message: "Proceed with this action??" });
    report(action);
  }
  return (
    <>
      <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => confirm(false)}>Confirmation dialog</MpButton>
      <MpButton status="danger" block style={{ marginBottom: 11 }} onClick={() => confirm(true)}>Confirm destructive action</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>Component invocation</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} status="warning" title="Confirm action" message="Proceed with this action??" />
    </>
  );
}
