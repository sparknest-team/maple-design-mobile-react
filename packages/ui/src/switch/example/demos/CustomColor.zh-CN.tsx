import { useState } from "react";

export default function CustomColor() {
  const [enabled, setEnabled] = useState(false);
  return <MpSwitch aria-label="自定义颜色开关" value={enabled} onValueChange={next => setEnabled(next === true)}
    checkedColor="#005f73" uncheckedColor="#9b2226" />;
}
