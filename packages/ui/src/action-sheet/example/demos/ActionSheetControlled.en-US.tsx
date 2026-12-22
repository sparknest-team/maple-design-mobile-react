import { useState } from "react";

const actions = [{ name: "Save draft" }, { name: "Publish report", disabled: true }];

export default function ControlledReportActions() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("Awaiting a choice");
  return <div>
    <MpButton onClick={() => setOpen(true)}>Manage report</MpButton>
    <MpActionSheet open={open} onOpenChange={setOpen} title="Report actions"
      actions={actions} closeOnClickAction={false} safeArea onSelect={action => setLast(action.name)} />
    <output>{last}</output>
  </div>;
}
