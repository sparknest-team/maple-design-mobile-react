import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function ChooseMenuTrigger() {
  const [trigger, setTrigger] = useState<"click" | "hover" | "focus">("click");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <label>Trigger
          <select value={trigger} onChange={event => setTrigger(event.target.value as typeof trigger)}>
            <option value="click">Click</option>
            <option value="hover">Hover</option>
            <option value="focus">Focus</option>
          </select>
        </label>
        <MpMenu key={trigger} trigger={trigger} options={actions}>
          <MpButton>File actions</MpButton>
        </MpMenu>
      </div>
    </MpLocaleProvider>
  );
}
