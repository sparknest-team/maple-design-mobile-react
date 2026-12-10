import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function BasicDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>组件调用</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="兰亭序" message="兰亭临帖 行书如行云流水"
        onConfirm={() => Message.success("confirm")} onCancel={() => Message.error("cancel")}
        onClosed={() => Message.info("closed")} />
    </>
  );
}
