import { useState } from "react";

export default function CheckboxDemo() {
  const [checked, setChecked] = useState(false);
  return <MpCheckbox checked={checked} onChange={next => setChecked(next === true)}>
    当前的值: {String(checked)}
  </MpCheckbox>;
}
