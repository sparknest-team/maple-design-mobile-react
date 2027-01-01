import { useState } from "react";

export default function ReadOnly() {
  const [value, setValue] = useState(false);
  return <MpRadio readOnly checked={value} onChange={next => setValue(next === true)}>
    当前的值: {String(value)}
  </MpRadio>;
}
