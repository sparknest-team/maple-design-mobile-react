import { useState } from "react";

export default function LoadingEditor() {
  const [loading, setLoading] = useState(true);
  const [value, setValue] = useState(false);
  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>Show loading feedback</MpCheckbox>
    <MpSwitch aria-label="Delivery updates" editMode="popup" loading={loading}
      value={value} onValueChange={next => setValue(next === true)} />
    <output aria-label="Committed state">{value ? "Enabled" : "Disabled"}</output>
  </div>;
}
