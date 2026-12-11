import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@maple-design/ui-react/radio";

export default function RadioInstanceActions() {
  const automatic = useRef<RadioInstance>(null);
  const [mode, setMode] = useState<RadioValue | null>("manual");

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <MpRadio ref={automatic} editMode="direct" value="automatic" modelValue={mode} onValueChange={setMode}>{"Automatic dispatch"}</MpRadio>
    <MpRadio editMode="direct" defaultValue={true} readOnly>{"Read-only confirmation"}</MpRadio>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <MpButton onClick={() => automatic.current?.select()}>{"Select automatic dispatch"}</MpButton>
      <MpButton onClick={() => setMode("manual")}>{"Restore manual dispatch"}</MpButton>
      <MpButton onClick={() => automatic.current?.focus()}>{"Focus automatic dispatch"}</MpButton>
      <MpButton onPointerDown={event => event.preventDefault()} onClick={() => automatic.current?.blur()}>{"Blur automatic dispatch"}</MpButton>
    </div>
    <output>{"Saved mode"} {String(mode)}</output>
  </div>;
}
