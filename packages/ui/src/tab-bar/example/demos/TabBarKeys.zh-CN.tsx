import { useState } from "react";

const tabs = [
  { name: "home", label: "首页" },
  { name: "favorites", label: "收藏" },
  { name: "profile", label: "我的" },
];

export default function TabBarKeys() {
  const [active, setActive] = useState<string | number>("home");
  const [entries, setEntries] = useState(tabs);
  return (
    <>
      <p>使用稳定的 key 和 name。选择标签后反转顺序，仍保持选中同一项。</p>
      <MpButton onClick={() => setEntries((values) => [...values].reverse())}>反转顺序</MpButton>
      <MpTabBar aria-label="应用导航" value={active} onValueChange={setActive}>
        {entries.map((tab) => (
          <MpTabBar.Item key={tab.name} name={tab.name} label={tab.label} />
        ))}
      </MpTabBar>
      <p aria-live="polite">当前选中：{entries.find((tab) => tab.name === active)?.label}</p>
    </>
  );
}
