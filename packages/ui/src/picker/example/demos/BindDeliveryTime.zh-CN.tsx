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
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="表单时段"
        value={value[0]}
        options={slots.filter(slot => !slot.disabled).map(slot => ({ label: slot.text, value: slot.value }))}
        onValueChange={next => {
          if (typeof next === "string" || typeof next === "number") setValue([next]);
        }}
      />
      <MpPicker columns={slots} value={value} onValueChange={setValue}
        title="配送时段" columnLabels={["配送时段"]} />
    </div>
  );
}
