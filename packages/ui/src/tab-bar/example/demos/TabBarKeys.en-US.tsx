import { useState } from "react";

const tabs = [
  { name: "home", label: "Home" },
  { name: "favorites", label: "Favorite" },
  { name: "profile", label: "Profile" },
];

export default function TabBarKeys() {
  const [active, setActive] = useState<string | number>("home");
  const [entries, setEntries] = useState(tabs);
  return (
    <>
      <p>Use a stable key and name. Select a label and reverse the order. The same item remains selected.</p>
      <MpButton onClick={() => setEntries((values) => [...values].reverse())}>Reverse cards</MpButton>
      <MpTabBar aria-label="Application navigation" value={active} onValueChange={setActive}>
        {entries.map((tab) => (
          <MpTabBar.Item key={tab.name} name={tab.name} label={tab.label} />
        ))}
      </MpTabBar>
      <p aria-live="polite">Current selection: {entries.find((tab) => tab.name === active)?.label}</p>
    </>
  );
}
