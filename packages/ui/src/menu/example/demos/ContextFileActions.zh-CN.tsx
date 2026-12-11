import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function ContextFileActions() {
  const [last, setLast] = useState("");
  return (
    <div>
      <MpMenu trigger="contextMenu" alignPoint options={actions}
        onSelect={(_, option) => setLast(String(option.label))}>
        <MpButton>右键打开文件操作</MpButton>
      </MpMenu>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
