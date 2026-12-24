export default function TabsDemo() {
  return (
    <MpTabs defaultValue="overview" tabListAriaLabel="Page content">
      <MpTabPane name="overview" title="Overview">
        Overview content
      </MpTabPane>
      <MpTabPane name="details" title="Details">
        Detail content
      </MpTabPane>
      <MpTabPane name="settings" title="Settings">
        Settings content
      </MpTabPane>
    </MpTabs>
  );
}
