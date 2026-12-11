import { useRef, useState } from "react";

export default function DialogPortalDirection() {
  const source = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  function toggleDirection() {
    const element = source.current;
    if (element) element.dir = element.dir === "rtl" ? "ltr" : "rtl";
  }

  return <section>
    <div ref={source} dir="rtl">
      <button type="button" onClick={() => setOpen(true)}>Edit delivery note</button>
      {target && <MpDialog open={open} onOpenChange={setOpen} popupContainer={target} title="Delivery note"
        confirmButtonText="Save" cancelButtonText="Cancel" closeButtonAriaLabel="Close dialog">
        <label>Note <input defaultValue="Leave at reception" /></label>
        <button type="button" onClick={toggleDirection}>Switch reading direction</button>
      </MpDialog>}
    </div>
    <div ref={setTarget} dir="ltr" />
  </section>;
}
