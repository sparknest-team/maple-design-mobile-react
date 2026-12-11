import { useState } from "react";

export default function Pending() {
  const [horizontal, setHorizontal] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [pending, setPending] = useState(false);
  const [customDot, setCustomDot] = useState(false);
  return (
    <>
      <MpRow align="center" style={{ marginBottom: 24 }}>
        <MpCheckbox checked={horizontal} onChange={value => setHorizontal(value === true)}>horizontal &nbsp; &nbsp;</MpCheckbox>
        <MpCheckbox checked={reverse} onChange={value => setReverse(value === true)}>reverse &nbsp; &nbsp;</MpCheckbox>
        <MpCheckbox checked={pending} onChange={value => setPending(value === true)}>pending &nbsp; &nbsp;</MpCheckbox>
        <MpCheckbox checked={customDot} onChange={value => setCustomDot(value === true)}>custom pendingDot</MpCheckbox>
      </MpRow>
      <MpTimeline aria-label="Milestone history"
        orientation={horizontal ? "horizontal" : "vertical"}
        reverse={reverse}
        pending={pending && "This is a pending dot"}
        dot={customDot && <MIconFire style={{ color: "#e70a0a" }} />}
      >
        <MpTimeline.Item label="2017-03-10" dotColor="#52C419">The first milestone</MpTimeline.Item>
        <MpTimeline.Item label="2018-05-12" dotColor="#F5222D">The second milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-09-30">The third milestone</MpTimeline.Item>
      </MpTimeline>
      <MpTimeline pendingContent="Waiting for the next milestone" />
    </>
  );
}
