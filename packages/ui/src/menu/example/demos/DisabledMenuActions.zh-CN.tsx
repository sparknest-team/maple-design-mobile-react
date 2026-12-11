import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档", disabled: true },
];

export default function DisabledMenuActions() {
  const [last, setLast] = useState("");
  const [disabled, setDisabled] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <label><input type="checkbox" checked={disabled} onChange={event => setDisabled(event.target.checked)} />
        禁用整个菜单</label>
      <MpMenu disabled={disabled} options={actions} onSelect={(_, option) => setLast(String(option.label))}>
        <MpButton disabled={disabled}>文件操作</MpButton>
      </MpMenu>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
