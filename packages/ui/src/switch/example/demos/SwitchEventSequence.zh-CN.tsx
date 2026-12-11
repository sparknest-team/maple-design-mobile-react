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
    <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>只读</MpCheckbox>
    <div>
      <MpSwitch ref={control} editMode="direct" size="md" aria-label="配送通知" readOnly={readOnly} value={value}
        onFocus={() => record("聚焦")} onBlur={() => record("失焦")} onClick={() => record("点击")}
        onValueChange={next => {
          setValue(next === true);
          record("更新：" + String(next));
        }}
        onChange={next => record("变化：" + String(next))} />
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <MpButton onClick={() => control.current?.focus()}>{"聚焦开关"}</MpButton>
      <MpButton onPointerDown={event => event.preventDefault()} onClick={() => control.current?.blur()}>{"移除开关焦点"}</MpButton>
      <MpButton onClick={() => setEvents([])}>{"清除日志"}</MpButton>
    </div>
    <output>{events.length ? events.join(" → ") : "暂无事件"}</output>
  </div>;
}
