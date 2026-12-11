import { useState } from "react";

export default function TabBarBadges() {
  const [active, setActive] = useState<string | number>(0);
  const [pill, setPill] = useState(false);
  return (
    <>
      <p>红点、66 和 99+ 放在图标外侧。切换胶囊指示器，观察徽标位置。</p>
      <MpSwitch
        editMode="direct"
        aria-label="胶囊指示器"
        value={pill}
        onValueChange={(v) => setPill(v === true)}
      />{" "}
      胶囊指示器
      <MpTabBar
        aria-label="应用导航"
        value={active}
        onValueChange={setActive}
        variant={pill ? "pill" : "standard"}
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
          badge
          renderIcon={
            <MpIcon size={22}>
              <MIconSearch />
            </MpIcon>
          }
        />
        <MpTabBar.Item
          label="收藏"
          badge={{ content: 66 }}
          renderIcon={
            <MpIcon size={22}>
              <MIconHeartFill />
            </MpIcon>
          }
        />
        <MpTabBar.Item
          label="我的"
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
