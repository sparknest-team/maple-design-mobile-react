import { useState } from "react";

export default function ReadOnly() {
  const [value, setValue] = useState(false);
  return <MpRadio readOnly modelValue={value} onValueChange={next => setValue(next === true)}>
    Current value: {String(value)}
  </MpRadio>;
}
