import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

export default function BasicSelection() {
  const [value, setValue] = useState<SelectProps["value"]>();
  return (
    <MpFormItem layout="vertical" hideLabel>
      <MpSelect
        value={value}
        onValueChange={setValue}
        aria-label="Basic single selection"
        clearable
        variant="standard"
        placeholder="Select an option"
      >
        <MpOption label="Eat" />
        <MpOption label="Sleep" />
      </MpSelect>
    </MpFormItem>
  );
}
