export default function Navigation() {
  return (
    <MpTabs defaultValue="overview">
      <MpTabsNavs aria-label="内容分类">
        <MpTabNav name="overview" title="概览" />
        <MpTabNav name="details" title="详情" />
        <MpTabNav name="settings" title="设置" />
      </MpTabsNavs>
    </MpTabs>
  );
}
