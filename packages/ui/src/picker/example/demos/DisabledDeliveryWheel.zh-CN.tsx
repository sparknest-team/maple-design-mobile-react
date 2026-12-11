import { useState } from "react";
import type { PickerValue } from "@maple-design/ui-react/picker";

const slots = [
  { text: "上午", value: "am" },
  { text: "中午（约满）", value: "noon", disabled: true },
  { text: "下午", value: "pm" },
];

export default function DisabledDeliveryWheel() {
  const [locked, setLocked] = useState(true);
  const [value, setValue] = useState<PickerValue[]>(["am"]);
  return (
    <div>
      <label>
        <input type="checkbox" checked={locked} onChange={event => setLocked(event.target.checked)} />
        锁定时段
      </label>
      <MpPicker columns={slots} disabled={locked} value={value} onValueChange={setValue}
        title="配送时段" columnLabels={["配送时段"]} />
    </div>
  );
}
