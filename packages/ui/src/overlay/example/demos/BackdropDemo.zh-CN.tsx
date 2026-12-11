import { useState } from "react";

export default function BackdropDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="primary" block onClick={() => setOpen(true)}>显示背景层</MpButton>
      <MpOverlay open={open} onOpenChange={setOpen} />
    </>
  );
}
