import { useRef, useState } from "react";
import type { CheckboxInstance } from "@maple-design/ui-react/checkbox";

export default function CheckboxInstanceActions() {
  const checkbox = useRef<CheckboxInstance>(null);
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState<Array<string | number | boolean>>(["email"]);

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <MpCheckbox ref={checkbox} editMode="direct" checked={checked}
      onValueChange={next => setChecked(next === true)}>{"Send a delivery receipt"}</MpCheckbox>
    <MpCheckbox editMode="direct" value="sms" checked={selected}
      onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>{"Add SMS"}</MpCheckbox>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <MpButton onClick={() => checkbox.current?.toggle(true)}>{"Check the receipt box"}</MpButton>
      <MpButton onClick={() => checkbox.current?.toggle(false)}>{"Uncheck the receipt box"}</MpButton>
      <MpButton onClick={() => checkbox.current?.focus()}>{"Focus the receipt box"}</MpButton>
      <MpButton onPointerDown={event => event.preventDefault()} onClick={() => checkbox.current?.blur()}>{"Blur the receipt box"}</MpButton>
    </div>
    <output>{"Receipt"} {JSON.stringify(checked)} · {"Channels"} {JSON.stringify(selected)}</output>
  </div>;
}
