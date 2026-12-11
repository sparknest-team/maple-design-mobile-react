import { useState } from "react";

export default function PopoverControlled() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpPopover open={open} onOpenChange={setOpen} content={
        <>
          {[0, 1, 2].map(index => (
            <MpCell key={index} onClick={() => setOpen(false)}>选项</MpCell>
          ))}
        </>
      }>
        <MpButton status="primary">双向绑定</MpButton>
      </MpPopover>
      <div style={{ marginBottom: 100 }} />
    </>
  );
}
