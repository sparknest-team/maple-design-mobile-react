import { useState } from "react";
const options = [
  { code: "PEK", name: "Beijing", country: "CN" },
  { code: "SHA", name: "Shanghai", country: "CN" },
  { code: "NRT", name: "Tokyo", country: "JP", unavailable: true },
];

export default function CustomFields() {
  const [value, setValue] = useState<string | null>("");
  return (
    <MpAutoComplete
      value={value}
      onValueChange={setValue}
      options={options}
      fieldNames={{ value: "code", label: "name", disabled: "unavailable" }}
      placeholder="输入城市"
      style={{ width: "100%", maxWidth: "320px" }}
      aria-label="输入城市"
      renderOption={(data) => (
        <>
          {data.label} · {String(data.raw.country)}
        </>
      )}
      footer={
        <div
          style={{
            padding: "6px 12px",
            color: "var(--mp-sys-color-content-tertiary)",
          }}
        >
          选择候选或继续自由输入
        </div>
      }
    />
  );
}
