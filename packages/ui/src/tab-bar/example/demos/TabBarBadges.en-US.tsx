import { useState } from "react";

export default function TabBarBadges() {
  const [active, setActive] = useState<string | number>(0);
  const [pill, setPill] = useState(false);
  return (
    <>
      <p>Red dot, 66 and 99+ outside the icon. Toggle the pill indicator to compare badge position.</p>
      <MpSwitch
        editMode="direct"
        aria-label="Pill indicator"
        value={pill}
        onValueChange={(v) => setPill(v === true)}
      />{" "}
      Pill indicator
      <MpTabBar
        aria-label="Application navigation"
        value={active}
        onValueChange={setActive}
        variant={pill ? "pill" : "standard"}
      >
        <MpTabBar.Item
          label="Home"
          renderIcon={
            <MpIcon size={22}>
              <MIconHomeFill />
            </MpIcon>
          }
        />
        <MpTabBar.Item
          label="Discover"
          badge
          renderIcon={
            <MpIcon size={22}>
              <MIconSearch />
            </MpIcon>
          }
        />
        <MpTabBar.Item
          label="Favorite"
          badge={{ content: 66 }}
          renderIcon={
            <MpIcon size={22}>
              <MIconHeartFill />
            </MpIcon>
          }
        />
        <MpTabBar.Item
          label="Profile"
          badge={{ content: 125, max: 99 }}
          renderIcon={
            <MpIcon size={22}>
              <MIconUserCircleFill />
            </MpIcon>
          }
        />
      </MpTabBar>
    </>
  );
}
