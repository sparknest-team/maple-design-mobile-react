import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const modes = [
  { value: "label", label: "默认：只匹配 label" },
  { value: "both", label: "配置：value 或 label" },
];
export default function SelectSearchMatching() {
  const [mode, setMode] = useState("label");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("");
  return (
    <MpSpace direction="column" align="stretch">
      <MpFormItem layout="vertical" size="sm" label="匹配字段">
        <MpRadioGroup
          value={mode}
          onValueChange={(next) => setMode(String(next))}
          aria-label="匹配字段"
          options={modes}
          variant="enclosed"
          size="sm"
        />
      </MpFormItem>
      <MpSpace>
        <MpSwitch
          value={caseSensitive}
          onValueChange={(next) => setCaseSensitive(next === true)}
          aria-label="区分大小写"
        />
        <span>区分大小写</span>
      </MpSpace>
      <MpSelect
        value={value}
        onValueChange={setValue}
        options={options}
        caseSensitive={caseSensitive}
        searchFields={mode === "both" ? ["value", "label"] : ["label"]}
        searchDelay={0}
        filterable
        placeholder="输入 Apple、apple 或 USER_A"
        aria-label="输入 Apple、apple 或 USER_A"
      />
      <p>
        默认搜索 label，不区分大小写；配置两字段后，USER_A 和 Apple
        都能找到同一个选项。
      </p>
    </MpSpace>
  );
}
