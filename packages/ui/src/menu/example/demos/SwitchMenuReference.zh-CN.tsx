import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function SwitchMenuReference() {
  const [first, setFirst] = useState<HTMLElement | null>(null);
  const [second, setSecond] = useState<HTMLElement | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <MpButton size="sm" ref={setFirst}>本月报表</MpButton>
      <MpButton size="sm" ref={setSecond}>历史报表</MpButton>
      <MpCheckbox checked={archived} onValueChange={next => setArchived(next === true)}>将菜单绑定到历史报表</MpCheckbox>
      <MpMenu reference={(archived ? second : first) ?? undefined} options={actions} />
    </div>
  );
}
