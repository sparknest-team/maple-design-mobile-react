import { useState } from "react";

const tabs = [
  { name: "home", label: "Home" },
  { name: "favorites", label: "Favorite" },
  { name: "profile", label: "Profile" },
];

export default function TabBarLabels() {
  const [active, setActive] = useState<string | number>("home");
  return (
    <>
      <p>Selected labels are bold. Click a label to see the change.</p>
      <MpTabBar aria-label="Application navigation" value={active} onValueChange={setActive}>
        {tabs.map((tab) => (
          <MpTabBar.Item key={tab.name} name={tab.name}>
            {({ active: selected }) => <span style={{ fontWeight: selected ? 700 : 400 }}>{tab.label}</span>}
          </MpTabBar.Item>
        ))}
      </MpTabBar>
    </>
  );
}
