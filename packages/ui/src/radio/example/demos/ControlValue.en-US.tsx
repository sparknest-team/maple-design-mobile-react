import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@maple-design/ui-react/radio";

export default function ControlValue() {
  const control = useRef<RadioInstance>(null);
  const [value, setValue] = useState<RadioValue | null>(null);

  return <MpSpace direction="column">
    <p>null means unselected; repeated selection does not deselect. Current value:{value === null ? "" : String(value)}</p>
    <MpRadio ref={control} modelValue={value} value={false} onValueChange={setValue}>Select the false option</MpRadio>
    <MpSpace wrap>
      <MpButton size="sm" onClick={() => control.current?.select()}>Select</MpButton>
      <MpButton size="sm" onClick={() => control.current?.focus()}>Focus</MpButton>
      <MpButton size="sm" onClick={() => setValue(null)}>Reset</MpButton>
    </MpSpace>
    <p>Read-only controls can receive focus; disabled controls cannot be edited. Enter/Space activates only this control.</p>
    <MpRadio defaultValue readOnly>Read only</MpRadio>
    <MpRadio defaultValue disabled>Disabled</MpRadio>
  </MpSpace>;
}
