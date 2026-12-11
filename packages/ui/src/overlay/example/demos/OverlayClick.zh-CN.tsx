import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function OverlayClick() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="primary" block onClick={() => setOpen(true)}>点击背景层</MpButton>
      <MpOverlay open={open} onOpenChange={setOpen} onClick={() => Message.success("点击了背景层")} />
    </>
  );
}
