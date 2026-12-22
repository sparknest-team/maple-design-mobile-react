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
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Form slot"
          value={value[0]}
          options={slots.filter(slot => !slot.disabled).map(slot => ({ label: slot.text, value: slot.value }))}
          onValueChange={next => {
            if (typeof next === "string" || typeof next === "number") setValue([next]);
          }}
        />
        <MpPicker columns={slots} value={value} onValueChange={setValue}
          title="Delivery slot" columnLabels={["Delivery slot"]} />
      </div>
    </MpLocaleProvider>
  );
}
