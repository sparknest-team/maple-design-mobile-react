import { useState } from "react";
import type { ProgressGroupMode } from "@maple-design/ui-react/progress-group";

const items = [
  { label: "Packed", value: 40, color: "#007f84" },
  { label: "In transit", value: 30, color: "#396ed1" },
];

export default function ProgressGroupSwitchMode() {
  const [mode, setMode] = useState<ProgressGroupMode>("line");
  function switchMode() {
    setMode(current => current === "line" ? "circle" : "line");
  }
  return (
    <section>
      <MpButton onClick={switchMode}>Switch progress layout</MpButton>
      <p><output>{mode === "line" ? "Line layout" : "Ring layout"}</output></p>
      <MpProgressGroup items={items} mode={mode} showText aria-label="Shipment progress" aria-keyshortcuts="M"
        onKeyDown={event => {
          if (!event.defaultPrevented && event.key.toLowerCase() === "m") switchMode();
        }} />
    </section>
  );
}
