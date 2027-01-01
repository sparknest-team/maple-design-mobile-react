import { useState } from "react";

export default function Disabled() {
  const [value, setValue] = useState(false);
  return <MpRadio disabled checked={value} onChange={next => setValue(next === true)}>
    Current value: {String(value)}
  </MpRadio>;
}
