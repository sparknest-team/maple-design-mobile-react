import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PageHeaderSurface() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="breadcrumb">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Content above the heading</h4>
        <MpCard variant="outline" size="sm">
          <MpPageHeader
            header={
              <MpBreadcrumb>
                <MpBreadcrumb.Item>Workspace</MpBreadcrumb.Item>
                <MpBreadcrumb.Item>Project</MpBreadcrumb.Item>
                <MpBreadcrumb.Item>Design system</MpBreadcrumb.Item>
              </MpBreadcrumb>
            }
            title={
              <MpSpace direction="column" size={0}>
                <span>Design system</span>
                <small>Project overview</small>
              </MpSpace>
            }
          />
        </MpCard>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="transparent">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Transparent background</h4>
        <MpCard variant="tonal" size="sm">
          <MpPageHeader
            title={
              <MpSpace direction="column" size={0}>
                <span>Design system</span>
                <small>Project overview</small>
              </MpSpace>
            }
            extra={
              <MpButton onClick={() => Message.success({ content: "Followed projects" })}>Follow</MpButton>
            }
          >
            <span>The transparent header blends into the background.</span>
          </MpPageHeader>
        </MpCard>
      </section>
    </div>
  );
}
