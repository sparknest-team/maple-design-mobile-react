import { useState } from "react";
import type { PickerValue } from "@maple-design/ui-react/picker";
import { enUS } from "@maple-design/ui-react/locale";

const slots = [
  { text: "Morning", value: "am" },
  { text: "Midday (fully booked)", value: "noon", disabled: true },
  { text: "Afternoon", value: "pm" },
];

export default function DisabledDeliveryWheel() {
  const [locked, setLocked] = useState(true);
  const [value, setValue] = useState<PickerValue[]>(["am"]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <label>
          <input type="checkbox" checked={locked} onChange={event => setLocked(event.target.checked)} />
          Lock the delivery slot
        </label>
        <MpPicker columns={slots} disabled={locked} value={value} onValueChange={setValue}
          title="Delivery slot" columnLabels={["Delivery slot"]} />
      </div>
    </MpLocaleProvider>
  );
}
