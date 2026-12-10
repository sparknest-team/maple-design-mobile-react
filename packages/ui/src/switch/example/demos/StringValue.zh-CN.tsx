import { useState } from "react";

export default function StringValue() {
  const [value, setValue] = useState("disabled");
  const [change, setChange] = useState("—");
  return <MpSpace direction="column">
    <MpSwitch aria-label="字符串值" value={value} checkedValue="enabled" uncheckedValue="disabled"
      onValueChange={next => setValue(String(next))} onChange={next => setChange(String(next))} />
    <output aria-live="polite">值: {value}; change: {change}</output>
  </MpSpace>;
}
