import { useState } from "react";

const regions = [{
  value: "east",
  label: "East region",
  children: [{ value: "port", label: "Port depot" }],
}];

export default function PopupReferenceLoading() {
  const [loading, setLoading] = useState(true);

  return (
    <section>
      <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>
        Load pickup regions
      </MpCheckbox>
      <MpCascader editMode="popup" openTriggerTarget="icon" defaultValue="port"
        aria-label="Pickup region" options={regions} loading={loading} />
    </section>
  );
}
