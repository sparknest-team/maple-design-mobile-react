import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

export default function ValueBinding() {
  const [value, setValue] = useState<RadioValue | null>(false);
  return <MpRadio value={1} modelValue={value} onValueChange={setValue}>Current value: {String(value)}</MpRadio>;
}
