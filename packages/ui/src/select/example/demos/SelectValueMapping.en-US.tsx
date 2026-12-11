import { useState } from "react";

const options = [
  { label: "Eat", value: 1 },
  { label: "Sleep", value: 2 },
];

export default function SelectValueMapping() {
  const [value, setValue] = useState<number>();
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect variant="outline" aria-label="Associated text value" placeholder="Associated text value" options={options} clearable value={value} onValueChange={next => setValue(typeof next === "number" ? next : undefined)} />
      <div>Current selection: {value}</div>
    </MpSpace>
  );
}
