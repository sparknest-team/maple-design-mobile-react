import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@maple-design/ui-react/radio";

export default function RadioInstanceActions() {
  const automatic = useRef<RadioInstance>(null);
  const [mode, setMode] = useState<RadioValue | null>("manual");

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <MpRadio ref={automatic} editMode="direct" value="automatic" modelValue={mode} onValueChange={setMode}>{"自动派送"}</MpRadio>
    <MpRadio editMode="direct" defaultValue={true} readOnly>{"只读确认项"}</MpRadio>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <MpButton onClick={() => automatic.current?.select()}>{"选中自动派送"}</MpButton>
      <MpButton onClick={() => setMode("manual")}>{"恢复人工派送"}</MpButton>
      <MpButton onClick={() => automatic.current?.focus()}>{"聚焦自动派送"}</MpButton>
      <MpButton onPointerDown={event => event.preventDefault()} onClick={() => automatic.current?.blur()}>{"移除自动派送焦点"}</MpButton>
    </div>
    <output>{"已保存模式"} {String(mode)}</output>
  </div>;
}
