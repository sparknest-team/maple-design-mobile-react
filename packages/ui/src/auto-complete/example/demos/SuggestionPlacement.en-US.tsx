import { useState } from "react";
const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const triggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
} as const;

export default function SuggestionPlacement() {
  const [disabled, setDisabled] = useState(false);
  return (
    <MpSpace direction="column">
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
        Disable input
      </MpCheckbox>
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
