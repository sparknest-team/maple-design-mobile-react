const categories = [
  { key: "all", title: "All" },
  { key: "music", title: "Music" },
  { key: "video", title: "Video" },
  { key: "books", title: "Books", disabled: true },
  { key: "games", title: "Game" },
  { key: "sports", title: "Sports" },
];

export default function Scrollable() {
  return (
    <MpTabs defaultValue="all" swipeable scrollPosition="center">
      <MpTabsNavs aria-label="Content category">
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
          <MpTabItem key={category.key} name={category.key}>{`${category.title} Content`}</MpTabItem>
        ))}
      </MpTabsItems>
    </MpTabs>
  );
}
