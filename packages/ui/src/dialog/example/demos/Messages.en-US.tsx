import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const examples = [
  { type: "info", label: "Info", title: "Information", message: "This is an informational message." },
  { type: "success", label: "Success", title: "Success message", message: "Action completed." },
  { type: "warning", label: "Warning", title: "Warning", message: "Confirm before continuing." },
  { type: "error", label: "Error", title: "Error message", message: "Something went wrong. Try again later." },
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
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>Component invocation</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} status="warning" title={warning.title} message={warning.message}
        onClickOverlay={() => Message.info("click-overlay")} />
    </>
  );
}
