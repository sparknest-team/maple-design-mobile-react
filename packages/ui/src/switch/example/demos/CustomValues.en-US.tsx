import { useState } from "react";

export default function CustomValues() {
  const [value, setValue] = useState("paused");
  return <div>
    <MpSwitch aria-label="Delivery updates" variant="round" size="lg"
      checkedValue="active" uncheckedValue="paused" value={value}
      onValueChange={next => { if (typeof next === "string") setValue(next); }}
      checkedColor="#08705d" uncheckedColor="#586170" handleElevation={4} ripple={false}
      checkedText="Active" uncheckedText="Paused"
      checkedIcon={<span aria-hidden="true">✓</span>} uncheckedIcon={<span aria-hidden="true">−</span>} />
    <p>Committed value <output>{value}</output></p>
  </div>;
}
