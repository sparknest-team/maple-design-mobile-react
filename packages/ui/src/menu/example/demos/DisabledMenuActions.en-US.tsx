import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive", disabled: true },
];

export default function DisabledMenuActions() {
  const [last, setLast] = useState("");
  const [disabled, setDisabled] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disable the menu</MpCheckbox>
        <MpMenu disabled={disabled} options={actions} onSelect={(_, option) => setLast(String(option.label))}>
          <MpButton disabled={disabled}>File actions</MpButton>
        </MpMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </MpLocaleProvider>
  );
}
