import { useState } from "react";

export default function TabBarDemo() {
  const [active, setActive] = useState<string | number>(0);
  return (
    <MpTabBar aria-label="Application navigation" value={active} onValueChange={setActive} variant="pill">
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
        renderIcon={
          <MpIcon size={22}>
            <MIconSearch />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="Favorite"
        renderIcon={
          <MpIcon size={22}>
            <MIconHeartFill />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="Profile"
        renderIcon={
          <MpIcon size={22}>
            <MIconUserCircleFill />
          </MpIcon>
        }
      />
    </MpTabBar>
  );
}
