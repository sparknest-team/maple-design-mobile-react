import { useState } from "react";

export default function Disabled() {
  const [value, setValue] = useState(false);
  return <MpRadio disabled modelValue={value} onValueChange={next => setValue(next === true)}>
    当前的值: {String(value)}
  </MpRadio>;
}
