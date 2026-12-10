import { useRef, useState } from "react";
import type { SwitchInstance } from "@maple-design/ui-react/switch";

export default function SwitchEventSequence() {
  const control = useRef<SwitchInstance>(null);
  const [value, setValue] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [events, setEvents] = useState<string[]>([]);
  function record(next: string) {
    setEvents(current => [...current.slice(-7), next]);
  }

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read only</MpCheckbox>
    <div>
      <MpSwitch ref={control} editMode="direct" size="md" aria-label="Delivery notifications" readOnly={readOnly} value={value}
        onFocus={() => record("focus")} onBlur={() => record("blur")} onClick={() => record("click")}
        onValueChange={next => {
          setValue(next === true);
          record("update: " + String(next));
        }}
        onChange={next => record("change: " + String(next))} />
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <MpButton onClick={() => control.current?.focus()}>{"Focus the switch"}</MpButton>
      <MpButton onPointerDown={event => event.preventDefault()} onClick={() => control.current?.blur()}>{"Blur the switch"}</MpButton>
      <MpButton onClick={() => setEvents([])}>{"Clear events"}</MpButton>
    </div>
    <output>{events.length ? events.join(" → ") : "No events yet"}</output>
  </div>;
}
