import { useState } from "react";

export default function TabBarNames() {
  const [active, setActive] = useState<string | number>("home-fill");
  return (
    <MpTabBar aria-label="应用导航" value={active} onValueChange={setActive}>
      <MpTabBar.Item
        label="首页"
        name="home-fill"
        renderIcon={
          <MpIcon size={22}>
            <MIconHomeFill />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="发现"
        name="search"
        renderIcon={
          <MpIcon size={22}>
            <MIconSearch />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="收藏"
        name="heart-fill"
        renderIcon={
          <MpIcon size={22}>
            <MIconHeartFill />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="我的"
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
