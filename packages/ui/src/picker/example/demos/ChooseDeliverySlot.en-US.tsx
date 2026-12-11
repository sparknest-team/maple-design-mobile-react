import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const slots = [
  { text: "Morning", value: "am" },
  { text: "Midday (fully booked)", value: "noon", disabled: true },
  { text: "Afternoon", value: "pm" },
];

export default function ChooseDeliverySlot() {
  const [confirmed, setConfirmed] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpPicker columns={slots} defaultValue={["am"]} title="Delivery slot"
          columnLabels={["Delivery slot"]} selectedValues={["pm"]}
          onConfirm={(_values, _indexes, [option]) => setConfirmed(String(option?.text ?? ""))} />
        <output aria-live="polite">Confirmed: {confirmed || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
