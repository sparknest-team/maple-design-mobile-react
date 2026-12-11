const checkStyle = {
  fontSize: 12,
  padding: 2,
  boxSizing: "border-box",
  borderRadius: "50%",
  backgroundColor: "var(--color-primary-light-1)",
} as const;

export default function Dots() {
  return (
    <div style={{ display: "flex" }}>
      <MpTimeline aria-label="里程碑时间轴" style={{ marginRight: 40 }}>
        <MpTimeline.Item label="2020-04-12" dotColor="#00B42A">第一个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-05-17">第二个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dot={<MIconClockCircle style={{ fontSize: 12, color: "#F53F3F" }} />}>第三个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dotColor="var(--color-fill-4)">第三个里程碑</MpTimeline.Item>
      </MpTimeline>
      <MpTimeline aria-label="里程碑时间轴" style={{ marginRight: 40 }}>
        <MpTimeline.Item label="2020-04-12" dot={<MIconCheck style={checkStyle} />}>第一个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-05-17" dot={<MIconCheck style={checkStyle} />} />
        <MpTimeline.Item label="2020-06-22">第三个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dotColor="var(--color-fill-4)">第三个里程碑</MpTimeline.Item>
      </MpTimeline>
      <MpTimeline aria-label="里程碑时间轴">
        <MpTimeline.Item label="2020-04-12">第一个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-05-17" dotColor="var(--color-fill-4)">第二个里程碑</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dotColor="var(--color-fill-4)">第三个里程碑</MpTimeline.Item>
      </MpTimeline>
    </div>
  );
}
