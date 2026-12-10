import { useState } from "react";

const regions = [{
  value: "east",
  label: "东区",
  children: [{ value: "port", label: "港口站" }],
}];

export default function PopupReferenceLoading() {
  const [loading, setLoading] = useState(true);

  return (
    <section>
      <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>
        加载取件区域
      </MpCheckbox>
      <MpCascader editMode="popup" openTriggerTarget="icon" defaultValue="port"
        aria-label="取件区域" options={regions} loading={loading} />
    </section>
  );
}
