import { useState } from "react";

const tabs = [
  { name: "home", label: "首页" },
  { name: "favorites", label: "收藏" },
  { name: "profile", label: "我的" },
];

export default function TabBarLabels() {
  const [active, setActive] = useState<string | number>("home");
  return (
    <>
      <p>选中标签加粗，点击标签查看变化。</p>
      <MpTabBar aria-label="应用导航" value={active} onValueChange={setActive}>
        {tabs.map((tab) => (
          <MpTabBar.Item key={tab.name} name={tab.name}>
            {({ active: selected }) => <span style={{ fontWeight: selected ? 700 : 400 }}>{tab.label}</span>}
          </MpTabBar.Item>
        ))}
      </MpTabBar>
    </>
  );
}
