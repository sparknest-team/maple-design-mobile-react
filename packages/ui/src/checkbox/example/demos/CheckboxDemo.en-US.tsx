import { useState } from "react";

export default function CheckboxDemo() {
  const [checked, setChecked] = useState(false);
  return <MpCheckbox checked={checked} onValueChange={next => setChecked(next === true)}>
    Current value: {String(checked)}
  </MpCheckbox>;
}
