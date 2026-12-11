export default function Extra() {
  return (
    <MpCollapse>
      <MpCollapse.Item
        headingLevel={3}
        region={false}
        title="Beijing Toutiao Technology Co., Ltd."
        name="1"
        extra={"Extra"}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        headingLevel={3}
        region={false}
        title="Beijing Toutiao Technology Co., Ltd."
        name={2}
        extra={
          <MpButton status="primary" size="sm">
            Action
          </MpButton>
        }
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
      <MpCollapse.Item
        headingLevel={3}
        region={false}
        title="Beijing Toutiao Technology Co., Ltd."
        name="3"
        extra={<MpTag size="sm">city</MpTag>}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </MpCollapse.Item>
    </MpCollapse>
  );
}
