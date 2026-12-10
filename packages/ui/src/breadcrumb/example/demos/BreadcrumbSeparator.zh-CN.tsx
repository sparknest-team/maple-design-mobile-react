export default function BreadcrumbSeparator() {
  return (
    <MpSpace direction="column">
      <MpBreadcrumb
        separator={<MIconMenuRight style={{ margin: "1px 4px 0" }} />}
      >
        <MpBreadcrumb.Item>首页</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>一级</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>二级</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <MpBreadcrumb separator="~">
        <MpBreadcrumb.Item>首页</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>频道</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>新闻</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <MpBreadcrumb>
        <MpBreadcrumb.Item>首页</MpBreadcrumb.Item>
        <MpBreadcrumb.Item separator="~">一级</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>二级</MpBreadcrumb.Item>
      </MpBreadcrumb>
    </MpSpace>
  );
}
