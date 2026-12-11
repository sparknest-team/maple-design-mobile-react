import { useState } from "react";

export default function BasicPopup() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton onClick={() => setOpen(true)}>打开弹出层</MpButton>
      <MpPopup open={open} onOpenChange={setOpen} aria-label="弹出层">
        <div style={{ padding: 24 }}>
          <p>弹出层的基础内容。</p>
          <MpButton onClick={() => setOpen(false)}>关闭</MpButton>
        </div>
      </MpPopup>
    </>
  );
}
