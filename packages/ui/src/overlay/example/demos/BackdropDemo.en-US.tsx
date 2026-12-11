import { useState } from "react";

export default function BackdropDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="primary" block onClick={() => setOpen(true)}>Show overlay</MpButton>
      <MpOverlay open={open} onOpenChange={setOpen} />
    </>
  );
}
