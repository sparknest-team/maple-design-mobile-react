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
      <MpTimeline aria-label="Milestone history" style={{ marginRight: 40 }}>
        <MpTimeline.Item label="2020-04-12" dotColor="#00B42A">The first milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-05-17">The second milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dot={<MIconClockCircle style={{ fontSize: 12, color: "#F53F3F" }} />}>The third milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dotColor="var(--color-fill-4)">The third milestone</MpTimeline.Item>
      </MpTimeline>
      <MpTimeline aria-label="Milestone history" style={{ marginRight: 40 }}>
        <MpTimeline.Item label="2020-04-12" dot={<MIconCheck style={checkStyle} />}>The first milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-05-17" dot={<MIconCheck style={checkStyle} />} />
        <MpTimeline.Item label="2020-06-22">The third milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dotColor="var(--color-fill-4)">The third milestone</MpTimeline.Item>
      </MpTimeline>
      <MpTimeline aria-label="Milestone history">
        <MpTimeline.Item label="2020-04-12">The first milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-05-17" dotColor="var(--color-fill-4)">The second milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-06-22" dotColor="var(--color-fill-4)">The third milestone</MpTimeline.Item>
      </MpTimeline>
    </div>
  );
}
