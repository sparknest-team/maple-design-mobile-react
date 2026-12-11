import { useState } from "react";

const actions = [{ name: "保存草稿" }, { name: "发布报告", disabled: true }];

export default function ControlledReportActions() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("尚未选择");
  return <div>
    <button type="button" onClick={() => setOpen(true)}>管理报告</button>
    <MpActionSheet open={open} onOpenChange={setOpen} title="报告操作"
      actions={actions} closeOnClickAction={false} safeArea onSelect={action => setLast(action.name)} />
    <output>{last}</output>
  </div>;
}
