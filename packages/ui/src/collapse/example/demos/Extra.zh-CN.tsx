export default function Extra() {
  return (
    <MpCollapse>
      <MpCollapse.Item
        headingLevel={3}
        region={false}
        title="北京今日头条科技有限公司"
        name="1"
        extra={"附加信息"}
      >
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        headingLevel={3}
        region={false}
        title="北京今日头条科技有限公司"
        name={2}
        extra={
          <MpButton status="primary" size="sm">
            操作
          </MpButton>
        }
      >
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        headingLevel={3}
        region={false}
        title="北京今日头条科技有限公司"
        name="3"
        extra={<MpTag size="sm">城市</MpTag>}
      >
        <div>北京今日头条科技有限公司</div>
      </MpCollapse.Item>
    </MpCollapse>
  );
}
