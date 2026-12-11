import { useState } from "react";

const options = [
  { value: 0, label: "保留零值" },
  { value: false, label: "允许假值" },
  { value: "", label: "保留空字符串" },
];

export default function FalsyMenuValues() {
  const [last, setLast] = useState("");
  return (
    <div>
      <MpMenu options={options} onSelect={value => setLast(JSON.stringify(value) ?? "—")}>
        <MpButton>选择归档标志</MpButton>
      </MpMenu>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
