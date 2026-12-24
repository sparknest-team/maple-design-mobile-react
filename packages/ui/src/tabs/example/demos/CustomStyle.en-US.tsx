export default function CustomStyle() {
  return (
    <MpTabs
      defaultValue="overview"
      itemClass="custom-tab-content"
      itemStyle={{ padding: "16px" }}
      itemWrapperClass="custom-tab-panel"
      itemWrapperStyle={{ border: "1px solid currentColor", borderRadius: "8px" }}
      tabClass="custom-tab-label"
      tabStyle={{ borderRadius: "8px" }}
    >
      <MpTabsNavs style={{ paddingInline: 0 }}>
        <MpTabNav name="overview" title="Overview" />
        <MpTabNav name="details" title="Details" />
      </MpTabsNavs>
      <MpTabsItems>
        <MpTabItem name="overview">Set styles for the navigation, content and wrapper.</MpTabItem>
        <MpTabItem name="details">
          Keep the built-in selected state with a custom class. Styles update reactively.
        </MpTabItem>
      </MpTabsItems>
    </MpTabs>
  );
}
