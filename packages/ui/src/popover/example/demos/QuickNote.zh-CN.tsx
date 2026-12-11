import { useState } from "react";

export default function QuickNote() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  return (
    <MpPopover open={open} onOpenChange={setOpen} title="快速备注" content={
      <MpSpace direction="column">
        <MpInput value={draft} onValueChange={value => setDraft(value ?? "")}
          placeholder="关闭后再次打开，草稿仍会保留" />
        <MpButton status="primary" block onClick={() => setOpen(false)}>完成</MpButton>
      </MpSpace>
    }>
      <MpButton status="primary">编辑备注</MpButton>
    </MpPopover>
  );
}
