import { useRef, useState } from "react";
import type { SliderInstance, SliderModelValue } from "@maple-design/ui-react/slider";
import { enUS } from "@maple-design/ui-react/locale";

export default function SliderStateLab() {
  const slider = useRef<SliderInstance>(null);
  const [score, setScore] = useState<SliderModelValue>([25, 75]);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [reading, setReading] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [deferred, setDeferred] = useState(false);
  const [reject, setReject] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disabled</MpCheckbox>
          <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read-only</MpCheckbox>
          <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>Reading</MpCheckbox>
          <MpCheckbox checked={invalid} onValueChange={next => setInvalid(next === true)}>Error style</MpCheckbox>
          <MpCheckbox checked={deferred} onValueChange={next => setDeferred(next === true)}>Edit in a popup</MpCheckbox>
          <MpCheckbox checked={reject} onValueChange={next => setReject(next === true)}>Reject saves</MpCheckbox>
        </div>
        <MpButton onClick={() => slider.current?.focus(1)}>Focus upper limit</MpButton>
        <MpSlider ref={slider} range showInput step={5} ariaLabel={["Minimum score", "Maximum score"]}
          value={score} onValueChange={setScore} disabled={disabled} readOnly={readOnly} readPretty={reading}
          status={invalid ? "danger" : undefined} editMode={deferred ? "popup" : "direct"} beforeCommit={() => !reject}
          clearable emptyValue={null} emptyText="Unset" />
        <output aria-live="polite">Saved range: {score === null ? "—" : String(score)}</output>
      </div>
    </MpLocaleProvider>
  );
}
