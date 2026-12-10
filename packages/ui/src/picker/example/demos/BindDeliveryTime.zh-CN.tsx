import { useState } from "react";
import type { PickerValue } from "@maple-design/ui-react/picker";

const slots = [
  { text: "上午", value: "am" },
  { text: "中午（约满）", value: "noon", disabled: true },
  { text: "下午", value: "pm" },
];

export default function BindDeliveryTime() {
  const [value, setValue] = useState<PickerValue[]>(["am"]);
  return (
    <div>
      <label>
        表单时段
        <select value={value[0]} onChange={event => setValue([event.target.value])}>
          {slots.filter(slot => !slot.disabled).map(slot => (
            <option key={slot.value} value={slot.value}>{slot.text}</option>
          ))}
        </select>
      </label>
      <MpPicker columns={slots} value={value} onValueChange={setValue}
        title="配送时段" columnLabels={["配送时段"]} />
    </div>
  );
}
