import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function PickupTime() {
  const [value, setValue] = useState<TimeModelValue>("09:30");
  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <label htmlFor="pickup-time">Pickup time</label>
      <MpTime
        name="pickupTime"
        required
        editMode="direct"
        id="pickup-time"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        renderSuffixIcon={({ popupOpen }) => <span aria-hidden="true">{popupOpen ? "▴" : "▾"}</span>}
        min="09:00"
        max="17:30"
        step={{ minute: 15 }}
        showNowButton={false}
      />
      <MpTime
        aria-label="Scheduled delivery time"
        defaultValue="14:00"
        format="HH:mm"
        min="13:00"
        max="18:00"
        step={{ minute: 30 }}
        showNowButton={false}
      />
      <output>{typeof value === "string" ? value : ""}</output>
    </MpSpace>
  );
}
