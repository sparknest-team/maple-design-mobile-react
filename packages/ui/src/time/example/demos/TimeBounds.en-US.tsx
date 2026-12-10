import { useState } from "react";

export default function TimeBounds() {
  const [value, setValue] = useState("10:30:38");
  const [narrow, setNarrow] = useState(false);
  const min = narrow ? "10:30:40" : "10:30:38";

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>
        Inclusive bounds: 10:30:38–10:31:02. Narrowing the bounds preserves the current model but prevents invalid
        confirmation.
      </p>
      <MpCheckbox checked={narrow} onValueChange={v => setNarrow(v === true)}>Move minimum to 10:30:40</MpCheckbox>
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
