export default function Modes() {
  return (
    <MpRow justify="space-between">
      <MpTimeline aria-label="Milestone history" mode="alternate" style={{ flex: 1 }}>
        <MpTimeline.Item label="2017-03-10">The first milestone</MpTimeline.Item>
        <MpTimeline.Item label="2018-05-12">The second milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-09-30" contentPlacement="left">The third milestone</MpTimeline.Item>
      </MpTimeline>
      <MpTimeline aria-label="Milestone history" mode="right" style={{ flex: 1 }}>
        <MpTimeline.Item label="2017-03-10">The first milestone</MpTimeline.Item>
        <MpTimeline.Item label="2018-05-12">The second milestone</MpTimeline.Item>
        <MpTimeline.Item label="2020-09-30" contentPlacement="left">The third milestone</MpTimeline.Item>
      </MpTimeline>
    </MpRow>
  );
}
