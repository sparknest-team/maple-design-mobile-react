import { useState } from "react";

export default function QuickNote() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  return (
    <MpPopover open={open} onOpenChange={setOpen} title="Quick note" content={
      <MpSpace direction="column">
        <MpInput value={draft} onValueChange={value => setDraft(value ?? "")}
          placeholder="Reopen to see the retained draft." />
        <MpButton status="primary" block onClick={() => setOpen(false)}>Done</MpButton>
      </MpSpace>
    }>
      <MpButton status="primary">Edit notes</MpButton>
    </MpPopover>
  );
}
