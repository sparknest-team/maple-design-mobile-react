import { useState } from "react";
import type { ProgressGroupMode } from "@maple-design/ui-react/progress-group";

const items = [
  { label: "已打包", value: 40, color: "#007f84" },
  { label: "运输中", value: 30, color: "#396ed1" },
];

export default function ProgressGroupSwitchMode() {
  const [mode, setMode] = useState<ProgressGroupMode>("line");
  function switchMode() {
    setMode(current => current === "line" ? "circle" : "line");
  }
  return (
    <section>
      <MpButton onClick={switchMode}>切换进度布局</MpButton>
      <p><output>{mode === "line" ? "条形布局" : "圆环布局"}</output></p>
      <MpProgressGroup items={items} mode={mode} showText aria-label="发货进度" aria-keyshortcuts="M"
        onKeyDown={event => {
          if (!event.defaultPrevented && event.key.toLowerCase() === "m") switchMode();
        }} />
    </section>
  );
}
