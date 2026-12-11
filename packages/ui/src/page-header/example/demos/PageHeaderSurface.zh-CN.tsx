import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PageHeaderSurface() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="breadcrumb">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>页头上方内容</h4>
        <MpCard variant="outline" size="sm">
          <MpPageHeader
            header={
              <MpBreadcrumb>
                <MpBreadcrumb.Item>工作台</MpBreadcrumb.Item>
                <MpBreadcrumb.Item>项目</MpBreadcrumb.Item>
                <MpBreadcrumb.Item>设计系统</MpBreadcrumb.Item>
              </MpBreadcrumb>
            }
            title={
              <MpSpace direction="column" size={0}>
                <span>设计系统</span>
                <small>项目概览</small>
              </MpSpace>
            }
          />
        </MpCard>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="transparent">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>透明底色</h4>
        <MpCard variant="tonal" size="sm">
          <MpPageHeader
            title={
              <MpSpace direction="column" size={0}>
                <span>设计系统</span>
                <small>项目概览</small>
              </MpSpace>
            }
            extra={<MpButton onClick={() => Message.success({ content: "已关注项目" })}>关注</MpButton>}
          >
            <span>页头默认透明，可以融入页面背景。</span>
          </MpPageHeader>
        </MpCard>
      </section>
    </div>
  );
}
