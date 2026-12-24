export default function Icons() {
  return (
    <MpTabs defaultValue="home">
      <MpTabsNavs
        aria-label="Navigation with icons"
        prefix={<MIconStarFill />}
        suffix={<MpButton size="xs">Admin</MpButton>}
      >
        <MpTabNav name="home" title="Home" icon={<MIconHomeFill />} />
        <MpTabNav name="profile" title="Profile" itemVertical icon={<MIconUserCircleFill />} />
      </MpTabsNavs>
      <MpTabsItems>
        <MpTabItem name="home">Home content</MpTabItem>
        <MpTabItem name="profile">Profile content</MpTabItem>
      </MpTabsItems>
    </MpTabs>
  );
}
