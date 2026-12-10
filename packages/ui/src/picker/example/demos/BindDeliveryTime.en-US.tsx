import { useState } from "react";
import type { PickerValue } from "@maple-design/ui-react/picker";
import { enUS } from "@maple-design/ui-react/locale";

const slots = [
  { text: "Morning", value: "am" },
  { text: "Midday (fully booked)", value: "noon", disabled: true },
  { text: "Afternoon", value: "pm" },
];

export default function BindDeliveryTime() {
  const [value, setValue] = useState<PickerValue[]>(["am"]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <label>
          Form slot
          <select value={value[0]} onChange={event => setValue([event.target.value])}>
            {slots.filter(slot => !slot.disabled).map(slot => (
              <option key={slot.value} value={slot.value}>{slot.text}</option>
            ))}
          </select>
        </label>
        <MpPicker columns={slots} value={value} onValueChange={setValue}
          title="Delivery slot" columnLabels={["Delivery slot"]} />
      </div>
    </MpLocaleProvider>
  );
}
