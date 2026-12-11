import { useState } from "react";

export default function CustomColor() {
  const [enabled, setEnabled] = useState(false);
  return <MpSwitch aria-label="Custom color switch" value={enabled} onValueChange={next => setEnabled(next === true)}
    checkedColor="#005f73" uncheckedColor="#9b2226" />;
}
