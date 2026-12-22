import { useState } from "react";
import type { MenuValue } from "@maple-design/ui-react/menu";

export default function MenuSelectionGuard() {
  const [allowed, setAllowed] = useState(false);
  const [selected, setSelected] = useState<MenuValue>();

  return <div style={{ display: "grid", gap: 8, maxWidth: 360 }}>
    <MpCheckbox checked={allowed} onValueChange={next => setAllowed(next === true)}>{"Allow archiving"}</MpCheckbox>
    <MpMenu modelValue={selected} onModelValueChange={setSelected}
      content={<MpMenuOption value="archive" onClick={event => {
        if (!allowed) event.preventDefault();
      }}>{"Archive the report"}</MpMenuOption>}>
      <MpButton size="sm">{"Report actions"}</MpButton>
    </MpMenu>
    <output>{"Selection"} {selected === "archive" ? "Archive the report" : "None"}</output>
  </div>;
}
