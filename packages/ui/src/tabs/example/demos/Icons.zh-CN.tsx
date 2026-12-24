export default function Icons() {
  return (
    <MpTabs defaultValue="home">
      <MpTabsNavs
        aria-label="带图标的导航"
        prefix={<MIconStarFill />}
        suffix={<MpButton size="xs">管理</MpButton>}
      >
        <MpTabNav name="home" title="首页" icon={<MIconHomeFill />} />
        <MpTabNav name="profile" title="我的" itemVertical icon={<MIconUserCircleFill />} />
      </MpTabsNavs>
      <MpTabsItems>
        <MpTabItem name="home">首页内容</MpTabItem>
        <MpTabItem name="profile">个人中心内容</MpTabItem>
      </MpTabsItems>
    </MpTabs>
  );
}
