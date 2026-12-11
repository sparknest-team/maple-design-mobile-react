import { useState } from "react";
import { showPicker } from "@maple-design/ui-react/picker";
import { enUS } from "@maple-design/ui-react/locale";
import "@maple-design/ui-react/picker/style";

const slots = [
  { text: "Morning", value: "am" },
  { text: "Midday (fully booked)", value: "noon", disabled: true },
  { text: "Afternoon", value: "pm" },
];

export default function OpenDeliveryPicker() {
  const [result, setResult] = useState("Choose a delivery slot");
  async function choose() {
    const selection = await showPicker({
      columns: slots, title: "Delivery slot",
      confirmButtonText: "Confirm slot", cancelButtonText: "Cancel",
    });
    if (selection.state === "close") {
      setResult("Closed");
      return;
    }
    const label = selection.state === "confirm" ? "Confirmed" : "Canceled";
    setResult(label + ": " + selection.options[0]?.text);
  }
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpButton onClick={() => void choose()}>Open delivery picker</MpButton>
        <output aria-live="polite" style={{ display: "block" }}>{result}</output>
      </div>
    </MpLocaleProvider>
  );
}
