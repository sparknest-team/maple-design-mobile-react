import { useState } from "react";

const options = [
  { label: "吃饭", value: 1 },
  { label: "睡觉", value: 2 },
];

export default function SelectValueMapping() {
  const [value, setValue] = useState<number>();
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect variant="outline" aria-label="文本关联值" placeholder="文本关联值" options={options} clearable value={value} onValueChange={next => setValue(typeof next === "number" ? next : undefined)} />
      <div>当前选择的是: {value}</div>
    </MpSpace>
  );
}
