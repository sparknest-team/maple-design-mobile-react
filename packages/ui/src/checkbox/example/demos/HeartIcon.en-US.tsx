import { useState } from "react";

export default function HeartIcon() {
  const [value, setValue] = useState(false);
  return <MpCheckbox checked={value} onValueChange={next => setValue(next === true)}
    checkedColor="var(--mp-color-danger)" uncheckedColor="var(--mp-color-warning)"
    checkedIcon={<MIconHeartFill size="24px" />} uncheckedIcon={<MIconHeartHalfFull size="24px" />}>
    Current value: {String(value)}
  </MpCheckbox>;
}
