import { useState } from "react";

export default function TabBarColors() {
  const [active, setActive] = useState<string | number>(0);
  return (
    <MpTabBar
      aria-label="应用导航"
      value={active}
      onValueChange={setActive}
      activeColor="var(--mp-sys-color-status-warning)"
    >
      <MpTabBar.Item
        label="首页"
        renderIcon={
          <MpIcon size={22}>
            <MIconHomeFill />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="发现"
        renderIcon={
          <MpIcon size={22}>
            <MIconSearch />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="收藏"
        renderIcon={
          <MpIcon size={22}>
            <MIconHeartFill />
          </MpIcon>
        }
      />
      <MpTabBar.Item
        label="我的"
        renderIcon={
          <MpIcon size={22}>
            <MIconUserCircleFill />
          </MpIcon>
        }
      />
    </MpTabBar>
  );
}
