import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function InteractionSession() {
  const [value, setValue] = useState<SliderModelValue>(20);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [max, setMax] = useState(100);
  const [starts, setStarts] = useState(0);
  const [ends, setEnds] = useState<SliderModelValue[]>([]);

  return (
    <div
      style={{ width: "100%", padding: "24px 0" }}
      onKeyDown={(event) => {
        switch (event.key.toLowerCase()) {
          case "d":
            setDisabled((previous) => !previous);
            break;
          case "r":
            setReadOnly((previous) => !previous);
            break;
          case "m":
            setMax((previous) => (previous === 100 ? 80 : 100));
            break;
          default:
            return;
        }
        event.preventDefault();
      }}
    >
      <p>While dragging the slider, press D to disable, R for read-only, or M to change the upper bound. Canceling still emits one end.</p>
      <MpSlider
        editMode="direct"
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
        max={max}
        aria-label="Session end"
        onStart={() => setStarts((count) => count + 1)}
        onEnd={(next) => setEnds((previous) => [...previous, next])}
      />
      <p role="status">
        start: {starts}; end: {ends.length}; Last proposal: {JSON.stringify(ends.at(-1)) ?? "—"}
      </p>
      <p>
        value: {String(value)}; disabled: {String(disabled)}; readonly: {String(readOnly)}; max: {max}
      </p>
      <MpButton
        onClick={() => {
          setDisabled(false);
          setReadOnly(false);
          setMax(100);
        }}
      >
        Restore controls
      </MpButton>
    </div>
  );
}
