export default function BreadcrumbSeparator() {
  return (
    <MpSpace direction="column">
      <MpBreadcrumb
        separator={<MIconMenuRight style={{ margin: "1px 4px 0" }} />}
      >
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Level one</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Level two</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <MpBreadcrumb separator="~">
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Channel</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <MpBreadcrumb>
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item separator="~">Level one</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Level two</MpBreadcrumb.Item>
      </MpBreadcrumb>
    </MpSpace>
  );
}
