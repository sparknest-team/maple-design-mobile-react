const maxRoutes = [
  { path: "/", label: "Home" },
  { path: "/sub-home", label: "Sub Home" },
  { path: "/all-channel", label: "All Channel" },
  { path: "/channel", label: "Channel" },
  { path: "/news", label: "News" },
  { path: "/post", label: "Post" },
];

export default function BreadcrumbMaxCount() {
  return (
    <MpSpace direction="column">
      <MpBreadcrumb maxCount={3}>
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Sub Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>All Channel</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Channel</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Post</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <MpBreadcrumb
        routes={maxRoutes}
        maxCount={3}
        onClick={(event) => {
          event.preventDefault();
        }}
        moreIcon={({ omittedItems }) => (
          <MpTooltip
            trigger={["hover", "focus", "click"]}
            content={omittedItems.map((item) => item.label).join(" / ")}
          >
            <MpButton
              htmlType="button"
              variant="text"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: 44,
                minHeight: 44,
                padding: 0,
                border: 0,
                color: "inherit",
                background: "transparent",
                cursor: "pointer",
              }}
              aria-label="Show hidden path"
            >
              <MIconMore aria-hidden="true" />
            </MpButton>
          </MpTooltip>
        )}
      />
    </MpSpace>
  );
}
