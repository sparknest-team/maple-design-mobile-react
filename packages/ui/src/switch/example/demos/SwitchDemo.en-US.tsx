import { useState } from "react";

export default function SwitchDemo() {
  const [enabled, setEnabled] = useState(false);
  return <MpSpace wrap>
    <MpSwitch aria-label="Enable notifications" value={enabled} onValueChange={next => setEnabled(next === true)} />
    <output>{String(enabled)}</output>
    <MpSwitch aria-label="Initially enabled" defaultValue={true} />
  </MpSpace>;
}
