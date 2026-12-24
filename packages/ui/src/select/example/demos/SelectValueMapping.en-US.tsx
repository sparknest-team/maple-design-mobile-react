import { useState } from "react";

export default function SelectValueMapping() {
  const [value, setValue] = useState<number>();
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect
        variant="outline"
        aria-label="Associated text value"
        placeholder="Associated text value"
        clearable
        value={value}
        onValueChange={next => setValue(typeof next === "number" ? next : undefined)}
      >
        <MpOption label="Eat" value={1} />
        <MpOption label="Sleep" value={2} />
      </MpSelect>
      <div>Current selection: {value}</div>
    </MpSpace>
  );
}
