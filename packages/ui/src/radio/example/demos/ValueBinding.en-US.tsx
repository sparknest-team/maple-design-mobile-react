import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

export default function ValueBinding() {
  const [value, setValue] = useState<RadioValue | null>(false);
  return <MpRadio value={1} checked={value} onChange={setValue}>Current value: {String(value)}</MpRadio>;
}
