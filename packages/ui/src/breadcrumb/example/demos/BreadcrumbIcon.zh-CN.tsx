export default function BreadcrumbIcon() {
  return (
    <MpSpace direction="column">
      <MpBreadcrumb>
        <MpBreadcrumb.Item>
          <MIconHomeFill role="img" aria-label="首页" />
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Channel</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <MpBreadcrumb>
        <MpBreadcrumb.Item>
          <MIconHomeFill role="img" aria-label="首页" />
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item>
          <MIconLink /> Channel
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
    </MpSpace>
  );
}
