import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const options = [
  { label: "Standard delivery", code: 204 },
  { label: "Next-day delivery", code: 305 },
];
const fields = { label: "label", value: "code" };

export default function SavedDeliveryCodes() {
  const [saved, setSaved] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpPicker columns={options} fieldNames={fields} defaultValue={[204]} title="Delivery speed"
          onConfirm={([code]) => setSaved(String(code))} />
        <output aria-live="polite">Saved code: {saved || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
