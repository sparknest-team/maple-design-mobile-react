import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function ControlledFileMenu() {
  const [open, setOpen] = useState(false);
  const [keepOpen, setKeepOpen] = useState(false);
  const [escapeCount, setEscapeCount] = useState(0);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label>
        <input type="checkbox" checked={keepOpen} onChange={event => setKeepOpen(event.target.checked)} />
        保持菜单打开
      </label>
      <MpMenu open={open} onOpenChange={next => { if (next || !keepOpen) setOpen(next); }}
        onKeyEscape={() => setEscapeCount(count => count + 1)} options={actions}>
        <MpButton>文件操作</MpButton>
      </MpMenu>
      <output aria-live="polite">收到 Escape 的次数: {escapeCount}</output>
    </div>
  );
}
