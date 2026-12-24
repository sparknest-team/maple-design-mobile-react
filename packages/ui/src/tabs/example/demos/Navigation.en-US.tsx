export default function Navigation() {
  return (
    <MpTabs defaultValue="overview">
      <MpTabsNavs aria-label="Content category">
        <MpTabNav name="overview" title="Overview" />
        <MpTabNav name="details" title="Details" />
        <MpTabNav name="settings" title="Settings" />
      </MpTabsNavs>
    </MpTabs>
  );
}
