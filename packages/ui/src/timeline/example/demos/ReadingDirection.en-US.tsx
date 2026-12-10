import { useState } from "react";

export default function ReadingDirection() {
  const [horizontal, setHorizontal] = useState(false);
  const [relative, setRelative] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [rtl, setRtl] = useState(false);
  return (
    <section>
      <fieldset style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <legend>Layout options</legend>
        <MpCheckbox checked={horizontal} onChange={value => setHorizontal(value === true)}>Horizontal layout</MpCheckbox>
        <MpCheckbox checked={relative} onChange={value => setRelative(value === true)}>Labels opposite content</MpCheckbox>
        <MpCheckbox checked={reverse} onChange={value => setReverse(value === true)}>Reverse order</MpCheckbox>
        <MpCheckbox checked={rtl} onChange={value => setRtl(value === true)}>Read from right to left</MpCheckbox>
      </fieldset>
      <MpTimeline aria-label="Delivery history" dir={rtl ? "rtl" : "ltr"} orientation={horizontal ? "horizontal" : "vertical"}
        labelPosition={relative ? "relative" : "same"} reverse={reverse}>
        <MpTimeline.Item label="09:00">Order confirmed</MpTimeline.Item>
        <MpTimeline.Item label="11:30">Parcel dispatched</MpTimeline.Item>
        <MpTimeline.Item label="15:00">Parcel delivered</MpTimeline.Item>
      </MpTimeline>
    </section>
  );
}
