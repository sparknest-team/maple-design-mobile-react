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
        placeholder="Type or select a city"
        clearable
        style={{ width: "100%", maxWidth: "320px" }}
        aria-label="Type or select a city"
      />
      <p>Current value: {value || "-"}</p>
    </>
  );
}
