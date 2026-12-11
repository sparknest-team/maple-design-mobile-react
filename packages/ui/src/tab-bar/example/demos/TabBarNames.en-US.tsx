import { useState } from "react";

export default function TabBarNames() {
  const [active, setActive] = useState<string | number>("home-fill");
  return (
    <MpTabBar aria-label="Application navigation" value={active} onValueChange={setActive}>
      <MpTabBar.Item
        label="Home"
        name="home-fill"
        renderIcon={
          <MpIcon size={22}>
            <MIconHomeFill />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="Discover"
        name="search"
        renderIcon={
          <MpIcon size={22}>
            <MIconSearch />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="Favorite"
        name="heart-fill"
        renderIcon={
          <MpIcon size={22}>
            <MIconHeartFill />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="Profile"
        name="user"
        renderIcon={
          <MpIcon size={22}>
            <MIconUserCircleFill />
          </MpIcon>
        }
      />
    </MpTabBar>
  );
}
