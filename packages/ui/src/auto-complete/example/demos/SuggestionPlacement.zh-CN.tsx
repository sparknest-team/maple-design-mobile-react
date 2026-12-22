import { useState } from "react";
const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const triggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
} as const;

export default function SuggestionPlacement() {
  const [disabled, setDisabled] = useState(false);
  return (
    <MpSpace direction="column">
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
        禁用输入
      </MpCheckbox>
      <MpAutoComplete
        editMode="direct"
        disabled={disabled}
        shouldOpen={() => true}
        options={options}
        triggerProps={triggerOptions}
        aria-label="透传配置示例"
      />
      <p role="status">
        顶层 disabled：{String(disabled)}；聚焦输入框查看向上展开的候选。
      </p>
    </MpSpace>
  );
}
