import { useState } from "react";
import type { AutoCompleteTriggerOptions } from "@maple-design/ui-react/auto-complete";

const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const triggerOptions: AutoCompleteTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
};

export default function SuggestionPlacement() {
  const [disabled, setDisabled] = useState(false);
  return (
    <MpSpace direction="column" block>
      <MpButton onClick={() => setDisabled((prev) => !prev)}>
        {disabled ? "Enable input" : "Disable input"}
      </MpButton>
      <MpAutoComplete
        editMode="direct"
        disabled={disabled}
        shouldOpen={() => true}
        options={options}
        triggerProps={triggerOptions}
        aria-label="Popup placement"
      />
      <p role="status">
        Top level disabled: {String(disabled)}; Focus the input to see
        suggestions open upwards.
      </p>
    </MpSpace>
  );
}
