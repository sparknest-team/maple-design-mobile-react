import { useState } from "react";
const options = [
  "Beijing",
  { value: 310000, label: "Shanghai" },
  { value: "chengdu", label: "Chengdu" },
  { value: "wuhan", label: "Wuhan", disabled: true },
];

export default function AutoCompleteDemo() {
  const [value, setValue] = useState<string | null>("");
  return (
    <>
      <MpAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        placeholder="输入或选择城市"
        clearable
        style={{ width: "100%", maxWidth: "320px" }}
        aria-label="输入或选择城市"
      />
      <p>当前值：{value || "-"}</p>
    </>
  );
}
