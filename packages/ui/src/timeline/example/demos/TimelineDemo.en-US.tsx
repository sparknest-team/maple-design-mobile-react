import { useState } from "react";

export default function TimelineDemo() {
  const [reverse, setReverse] = useState(false);
  return (
    <>
      <div style={{ marginBottom: 40 }}>
        <span style={{ verticalAlign: "middle", marginRight: 8 }}>Reverse</span>{" "}
        <MpRadio.Group aria-label="Reverse" value={reverse} onChange={value => setReverse(value === true)} style={{ marginBottom: 30 }}>
          <MpRadio value={false}>No Reverse</MpRadio>
          <MpRadio value={true}>Reverse</MpRadio>
        </MpRadio.Group>
      </div>
      <MpTimeline aria-label="Milestone history" reverse={reverse}>
        <MpTimeline.Item label="2017-03-10">The first milestone</MpTimeline.Item>
        <MpTimeline.Item label="2018-05-12">The second milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-09-30">The third milestone</MpTimeline.Item>
      </MpTimeline>
    </>
  );
}
