import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function BasicDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setOpen(true)}>Component invocation</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork"
        onConfirm={() => Message.success("confirm")} onCancel={() => Message.error("cancel")}
        onClosed={() => Message.info("closed")} />
    </>
  );
}
