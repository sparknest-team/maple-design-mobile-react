const tabs = [
  { name: "home", label: "Home" },
  { name: "favorites", label: "Favorite" },
  { name: "profile", label: "Profile" },
];

export default function TabBarUncontrolled() {
  return (
    <>
      <p>
        Favorite is selected initially. Click a tab to switch. The default value is read only at
        initialization.
      </p>
      <MpTabBar defaultValue="favorites">
        {tabs.map((tab) => (
          <MpTabBar.Item key={tab.name} name={tab.name} label={tab.label} />
        ))}
      </MpTabBar>
    </>
  );
}
