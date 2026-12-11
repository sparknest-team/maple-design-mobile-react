export default function Icons() {
  return (
    <MpTimeline aria-label="Milestone history">
      <MpTimeline.Item label="2017-03-10" dotColor="#00B42A">The first milestone</MpTimeline.Item>
      <MpTimeline.Item label="2018-05-22">The second milestone</MpTimeline.Item>
      <MpTimeline.Item label="2020-06-22" dotColor="#F53F3F">
        The third milestone
        <MIconExclamationCircleFill style={{ color: "#F53F3F", fontSize: 12, marginLeft: 4 }} />
      </MpTimeline.Item>
      <MpTimeline.Item label="2020-09-30" dotColor="#C9CDD4">The fourth milestone</MpTimeline.Item>
    </MpTimeline>
  );
}
