import { useState } from "react";

export default function RadioDemo() {
  const [value, setValue] = useState(false);
  return <MpRadio checked={value} onChange={next => setValue(next === true)}>
    Current value: {String(value)}
  </MpRadio>;
}
