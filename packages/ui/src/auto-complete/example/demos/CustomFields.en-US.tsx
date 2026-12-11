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
      placeholder="Type a city"
      style={{ width: "100%", maxWidth: "320px" }}
      aria-label="Type a city"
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
          Choose a suggestion or continue typing
        </div>
      }
    />
  );
}
