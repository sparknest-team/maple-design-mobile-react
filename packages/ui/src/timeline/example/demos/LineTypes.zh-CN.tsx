export default function LineTypes() {
  return (
    <MpTimeline aria-label="里程碑时间轴">
      <MpTimeline.Item label="2017-03-10" lineType="dashed">
        第一个里程碑
        <br />
        <span style={{ fontSize: 12, marginTop: 4 }}>这是一条描述信息</span>
      </MpTimeline.Item>
      <MpTimeline.Item label="2018-05-12" lineType="dashed">
        第二个里程碑
        <br />
        <span style={{ fontSize: 12, marginTop: 4 }}>这是一条描述信息</span>
      </MpTimeline.Item>
      <MpTimeline.Item label="2020-09-30" lineType="dashed">
        第三个里程碑
        <br />
        <span style={{ fontSize: 12, marginTop: 4 }}>这是一条描述信息</span>
      </MpTimeline.Item>
    </MpTimeline>
  );
}
