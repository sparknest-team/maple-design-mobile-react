import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function InteractionStates() {
  const [value, setValue] = useState<SliderModelValue>(30);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [danger, setDanger] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} onChange={(next) => setDisabled(next === true)}>disabled</MpCheckbox>
        <MpCheckbox checked={readOnly} onChange={(next) => setReadOnly(next === true)}>readonly</MpCheckbox>
        <MpCheckbox checked={danger} onChange={(next) => setDanger(next === true)}>danger</MpCheckbox>
      </MpSpace>
      <MpSlider
        value={value}
        onChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
        status={danger ? "danger" : undefined}
      />
    </MpSpace>
  );
}
