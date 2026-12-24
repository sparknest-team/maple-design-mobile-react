export default function TabsDemo() {
  return (
    <MpTabs defaultValue="overview" tabListAriaLabel="页面内容">
      <MpTabPane name="overview" title="概览">
        概览内容
      </MpTabPane>
      <MpTabPane name="details" title="详情">
        详情内容
      </MpTabPane>
      <MpTabPane name="settings" title="设置">
        设置内容
      </MpTabPane>
    </MpTabs>
  );
}
