import { useState } from "react";
import type { MenuValue } from "@maple-design/ui-react/menu";

export default function MenuSelectionGuard() {
  const [allowed, setAllowed] = useState(false);
  const [selected, setSelected] = useState<MenuValue>();

  return <div style={{ display: "grid", gap: 8, maxWidth: 360 }}>
    <label>
      <input type="checkbox" checked={allowed} onChange={event => setAllowed(event.currentTarget.checked)} /> {"允许归档"}
    </label>
    <MpMenu modelValue={selected} onModelValueChange={setSelected}
      content={<MpMenuOption value="archive" onClick={event => {
        if (!allowed) event.preventDefault();
      }}>{"归档报告"}</MpMenuOption>}>
      <button type="button">{"报告操作"}</button>
    </MpMenu>
    <output>{"选中项"} {selected === "archive" ? "归档报告" : "无"}</output>
  </div>;
}
