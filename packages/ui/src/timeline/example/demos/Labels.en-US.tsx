export default function Labels() {
  return (
    <MpTimeline aria-label="Milestone history">
      <MpTimeline.Item label={<MpTag icon={<MIconCheckCircleFill />}>Passed</MpTag>}>
        Code Review
      </MpTimeline.Item>
    </MpTimeline>
  );
}
