const categories = [
  { key: "all", title: "全部" },
  { key: "music", title: "音乐" },
  { key: "video", title: "视频" },
  { key: "books", title: "图书", disabled: true },
  { key: "games", title: "游戏" },
  { key: "sports", title: "运动" },
];

export default function Scrollable() {
  return (
    <MpTabs defaultValue="all" swipeable scrollPosition="center">
      <MpTabsNavs aria-label="内容分类">
        {categories.map(category => (
          <MpTabNav
            key={category.key}
            name={category.key}
            title={category.title}
            disabled={category.disabled}
          />
        ))}
      </MpTabsNavs>
      <MpTabsItems>
        {categories.map(category => (
          <MpTabItem key={category.key} name={category.key}>{`${category.title}内容`}</MpTabItem>
        ))}
      </MpTabsItems>
    </MpTabs>
  );
}
