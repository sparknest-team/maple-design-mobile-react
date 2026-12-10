export default function LineTypes() {
  return (
    <MpTimeline aria-label="Milestone history">
      <MpTimeline.Item label="2017-03-10" lineType="dashed">
        The first milestone
        <br />
        <span style={{ fontSize: 12, marginTop: 4 }}>This is a descriptive message</span>
      </MpTimeline.Item>
      <MpTimeline.Item label="2018-05-12" lineType="dashed">
        The second milestone
        <br />
        <span style={{ fontSize: 12, marginTop: 4 }}>This is a descriptive message</span>
      </MpTimeline.Item>
      <MpTimeline.Item label="2020-09-30" lineType="dashed">
        The third milestone
        <br />
        <span style={{ fontSize: 12, marginTop: 4 }}>This is a descriptive message</span>
      </MpTimeline.Item>
    </MpTimeline>
  );
}
