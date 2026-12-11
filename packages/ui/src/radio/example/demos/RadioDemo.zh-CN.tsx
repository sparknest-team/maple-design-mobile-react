import { useState } from "react";

export default function RadioDemo() {
  const [value, setValue] = useState(false);
  return <MpRadio modelValue={value} onValueChange={next => setValue(next === true)}>
    当前的值: {String(value)}
  </MpRadio>;
}
