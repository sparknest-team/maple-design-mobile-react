import { useState } from "react";

export default function Pending() {
  const [horizontal, setHorizontal] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [pending, setPending] = useState(false);
  const [customDot, setCustomDot] = useState(false);
  return (
    <>
      <MpRow align="center" style={{ marginBottom: 24 }}>
        <MpCheckbox checked={horizontal} onChange={value => setHorizontal(value === true)}>横向 &nbsp; &nbsp;</MpCheckbox>
        <MpCheckbox checked={reverse} onChange={value => setReverse(value === true)}>倒序 &nbsp; &nbsp;</MpCheckbox>
        <MpCheckbox checked={pending} onChange={value => setPending(value === true)}>待办节点 &nbsp; &nbsp;</MpCheckbox>
        <MpCheckbox checked={customDot} onChange={value => setCustomDot(value === true)}>自定义待办节点</MpCheckbox>
      </MpRow>
      <MpTimeline aria-label="里程碑时间轴"
        orientation={horizontal ? "horizontal" : "vertical"}
        reverse={reverse}
        pending={pending && "这是一个待办节点"}
        dot={customDot && <MIconFire style={{ color: "#e70a0a" }} />}
      >
        <MpTimeline.Item label="2017-03-10" dotColor="#52C419">第一个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2018-05-12" dotColor="#F5222D">第二个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-09-30">第三个里程碑</MpTimeline.Item>
      </MpTimeline>
      <MpTimeline pendingContent="等待下一个里程碑" />
    </>
  );
}
