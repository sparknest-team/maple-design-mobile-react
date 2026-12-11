import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function ValueBinding() {
  const [selected, setSelected] = useState<CheckboxValue[]>([]);
  return <MpCheckbox checked={selected} value={1} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>
    Option 1, selected values: {JSON.stringify(selected, null, 2)}
  </MpCheckbox>;
}
