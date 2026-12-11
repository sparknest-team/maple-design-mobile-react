import { useState } from "react";

export default function PickupKeyboard() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  return <section>
    <button type="button" onClick={() => setOpen(true)}>Enter pickup code</button>
    <output>{value || "No code entered"}</output>
    <MpNumberKeyboard title="Pickup code" theme="custom" maxLength={6} closeButtonText="Done"
      value={value} onChange={setValue} open={open} onOpenChange={setOpen} />
  </section>;
}
