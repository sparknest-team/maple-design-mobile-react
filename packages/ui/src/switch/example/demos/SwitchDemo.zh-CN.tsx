import { useState } from "react";

export default function SwitchDemo() {
  const [enabled, setEnabled] = useState(false);
  return <MpSpace wrap>
    <MpSwitch aria-label="启用通知" value={enabled} onValueChange={next => setEnabled(next === true)} />
    <output>{String(enabled)}</output>
    <MpSwitch aria-label="默认开启" defaultValue={true} />
  </MpSpace>;
}
