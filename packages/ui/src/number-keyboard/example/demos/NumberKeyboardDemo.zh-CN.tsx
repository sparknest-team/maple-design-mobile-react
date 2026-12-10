import { useState } from "react";

export default function PickupKeyboard() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  return <section>
    <button type="button" onClick={() => setOpen(true)}>输入取件码</button>
    <output>{value || "尚未输入"}</output>
    <MpNumberKeyboard title="取件码" theme="custom" maxLength={6} closeButtonText="完成"
      value={value} onChange={setValue} open={open} onOpenChange={setOpen} />
  </section>;
}
