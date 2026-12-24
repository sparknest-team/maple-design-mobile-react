export default function LazyTabDrafts() {
  return (
    <MpTabs defaultValue="overview" lazyLoad>
      <MpTabsNavs aria-label="Details category">
        <MpTabNav name="overview" title="Overview" />
        <MpTabNav name="details" title="Details" />
      </MpTabsNavs>
      <MpTabsItems>
        <MpTabItem name="overview">Overview mounts on first open.</MpTabItem>
        <MpTabItem name="details" destroyOnHide>
          Details unmount on exit and mount again when reopened.
        </MpTabItem>
      </MpTabsItems>
    </MpTabs>
  );
}
