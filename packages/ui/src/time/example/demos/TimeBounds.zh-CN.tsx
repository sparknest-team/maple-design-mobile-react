import { useState } from "react";

export default function TimeBounds() {
  const [value, setValue] = useState("10:30:38");
  const [narrow, setNarrow] = useState(false);
  const min = narrow ? "10:30:40" : "10:30:38";

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>包含边界：10:30:38–10:31:02。收紧边界不会改写已有模型，但越界值无法确认。</p>
      <MpCheckbox checked={narrow} onValueChange={v => setNarrow(v === true)}>将下限调整为 10:30:40</MpCheckbox>
      <MpTime
        value={value}
        onValueChange={next => {
          if (typeof next === "string") setValue(next);
        }}
        editMode="direct"
        format="HH:mm:ss"
        min={min}
        max="10:31:02"
      />
      <MpTimePicker value={value} onValueChange={setValue} format="HH:mm:ss" min={min} max="10:31:02" />
      <span>{value}</span>
    </MpSpace>
  );
}
