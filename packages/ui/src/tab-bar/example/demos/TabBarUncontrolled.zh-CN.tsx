const tabs = [
  { name: "home", label: "首页" },
  { name: "favorites", label: "收藏" },
  { name: "profile", label: "我的" },
];

export default function TabBarUncontrolled() {
  return (
    <>
      <p>无需受控值，初始选中收藏，点击即可切换。defaultValue 仅在初始化时读取。</p>
      <MpTabBar defaultValue="favorites">
        {tabs.map((tab) => (
          <MpTabBar.Item key={tab.name} name={tab.name} label={tab.label} />
        ))}
      </MpTabBar>
    </>
  );
}
