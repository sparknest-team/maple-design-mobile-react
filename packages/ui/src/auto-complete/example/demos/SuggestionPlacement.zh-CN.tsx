import { useState } from "react";
import type { AutoCompleteTriggerOptions } from "@maple-design/ui-react/auto-complete";

const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const triggerOptions: AutoCompleteTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
};

export default function SuggestionPlacement() {
  const [disabled, setDisabled] = useState(false);
  return (
    <MpSpace direction="column" block>
      <MpButton onClick={() => setDisabled((prev) => !prev)}>
        {disabled ? "启用输入" : "禁用输入"}
      </MpButton>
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
