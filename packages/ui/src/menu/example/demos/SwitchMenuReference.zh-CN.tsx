import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function SwitchMenuReference() {
  const [first, setFirst] = useState<HTMLButtonElement | null>(null);
  const [second, setSecond] = useState<HTMLButtonElement | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <button type="button" ref={setFirst}>本月报表</button>
      <button type="button" ref={setSecond}>历史报表</button>
      <label><input type="checkbox" checked={archived} onChange={event => setArchived(event.target.checked)} />
        将菜单绑定到历史报表</label>
      <MpMenu reference={(archived ? second : first) ?? undefined} options={actions} />
    </div>
  );
}
