import { useState } from "react";
import type { MenuValue } from "@maple-design/ui-react/menu";

export default function MenuSelectionGuard() {
  const [allowed, setAllowed] = useState(false);
  const [selected, setSelected] = useState<MenuValue>();

  return <div style={{ display: "grid", gap: 8, maxWidth: 360 }}>
    <label>
      <input type="checkbox" checked={allowed} onChange={event => setAllowed(event.currentTarget.checked)} /> {"Allow archiving"}
    </label>
    <MpMenu modelValue={selected} onModelValueChange={setSelected}
      content={<MpMenuOption value="archive" onClick={event => {
        if (!allowed) event.preventDefault();
      }}>{"Archive the report"}</MpMenuOption>}>
      <button type="button">{"Report actions"}</button>
    </MpMenu>
    <output>{"Selection"} {selected === "archive" ? "Archive the report" : "None"}</output>
  </div>;
}
