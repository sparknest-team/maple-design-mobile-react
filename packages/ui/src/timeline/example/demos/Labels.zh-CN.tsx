export default function Labels() {
  return (
    <MpTimeline aria-label="里程碑时间轴">
      <MpTimeline.Item label={<MpTag icon={<MIconCheckCircleFill />}>已通过</MpTag>}>
        代码审查
      </MpTimeline.Item>
    </MpTimeline>
  );
}
