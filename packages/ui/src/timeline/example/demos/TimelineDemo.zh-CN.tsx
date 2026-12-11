import { useState } from "react";

export default function TimelineDemo() {
  const [reverse, setReverse] = useState(false);
  return (
    <>
      <div style={{ marginBottom: 40 }}>
        <span style={{ verticalAlign: "middle", marginRight: 8 }}>倒序</span>{" "}
        <MpRadio.Group aria-label="倒序" value={reverse} onChange={value => setReverse(value === true)} style={{ marginBottom: 30 }}>
          <MpRadio value={false}>正序</MpRadio>
          <MpRadio value={true}>倒序</MpRadio>
        </MpRadio.Group>
      </div>
      <MpTimeline aria-label="里程碑时间轴" reverse={reverse}>
        <MpTimeline.Item label="2017-03-10">第一个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2018-05-12">第二个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-09-30">第三个里程碑</MpTimeline.Item>
      </MpTimeline>
    </>
  );
}
