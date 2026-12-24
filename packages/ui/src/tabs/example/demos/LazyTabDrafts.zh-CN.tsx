export default function LazyTabDrafts() {
  return (
    <MpTabs defaultValue="overview" lazyLoad>
      <MpTabsNavs aria-label="详情分类">
        <MpTabNav name="overview" title="概览" />
        <MpTabNav name="details" title="详情" />
      </MpTabsNavs>
      <MpTabsItems>
        <MpTabItem name="overview">概览首次打开时挂载。</MpTabItem>
        <MpTabItem name="details" destroyOnHide>
          详情离开时卸载，再次打开会重新挂载。
        </MpTabItem>
      </MpTabsItems>
    </MpTabs>
  );
}
