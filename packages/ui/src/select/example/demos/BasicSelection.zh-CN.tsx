import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

export default function BasicSelection() {
  const [value, setValue] = useState<SelectProps["value"]>();
  return (
    <MpFormItem layout="vertical" hideLabel>
      <MpSelect
        value={value}
        onValueChange={setValue}
        aria-label="基础单选示例"
        clearable
        variant="standard"
        placeholder="请选择一个选项"
      >
        <MpOption label="吃饭" />
        <MpOption label="睡觉" />
      </MpSelect>
    </MpFormItem>
  );
}
