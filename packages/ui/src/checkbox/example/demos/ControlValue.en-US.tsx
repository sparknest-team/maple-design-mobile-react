import { useRef, useState } from "react";
import type { CheckboxInstance, CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function ControlValue() {
  const control = useRef<CheckboxInstance>(null);
  const [value, setValue] = useState(false);
  const [selected, setSelected] = useState<CheckboxValue[]>([0]);

  return <MpSpace direction="column">
    <p>Boolean models emit booleans; array models use value as the option ID. Current value:{String(value)}</p>
    <MpCheckbox ref={control} checked={value} onValueChange={next => setValue(next === true)}>Enable notifications</MpCheckbox>
    <MpSpace wrap>
      <MpButton size="sm" onClick={() => control.current?.toggle()}>Toggle selection</MpButton>
      <MpButton size="sm" onClick={() => control.current?.focus()}>Focus</MpButton>
      <MpButton size="sm" onClick={() => setValue(false)}>Reset</MpButton>
    </MpSpace>
    <p>Array model:{JSON.stringify(selected, null, 2)}</p>
    <MpCheckbox checked={selected} value={0} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>Number 0</MpCheckbox>
    <MpCheckbox checked={selected} value={false} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>Boolean false</MpCheckbox>
    <p>Read-only controls can receive focus; disabled controls cannot be edited. Enter/Space activates only this control.</p>
    <MpCheckbox defaultChecked readOnly>Read only</MpCheckbox>
    <MpCheckbox defaultChecked disabled>Disabled</MpCheckbox>
  </MpSpace>;
}
