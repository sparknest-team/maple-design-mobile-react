import { useState } from "react";

export default function Events() {
  const [value, setValue] = useState(false);
  const [events, setEvents] = useState<string[]>([]);
  function record(name: string) {
    setEvents(previous => [...previous.slice(-7), name]);
  }

  return <>
    <p>按 Tab 聚焦，再按空格或回车切换。</p>
    <MpSwitch size="md" aria-label="事件顺序" value={value}
      onFocus={() => record("focus")} onBlur={() => record("blur")} onClick={() => record("click")}
      onValueChange={next => { setValue(next === true); record("update: " + String(next)); }}
      onChange={next => record("change: " + String(next))} />
    <p aria-live="polite">{events.join(" → ") || "暂无事件"}</p>
    <MpButton onClick={() => setEvents([])}>清空事件</MpButton>
  </>;
}
