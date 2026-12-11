import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PageHeaderComplete() {
  return (
    <MpCard variant="outline" size="sm">
      <MpPageHeader
        showBack
        onBack={() => Message.info({ content: "Go back" })}
        header={
          <MpBreadcrumb>
            <MpBreadcrumb.Item>Workspace</MpBreadcrumb.Item>
            <MpBreadcrumb.Item>Project</MpBreadcrumb.Item>
          </MpBreadcrumb>
        }
        avatar={
          <MpAvatar shape="square" size={32}>
            D
          </MpAvatar>
        }
        title={
          <MpSpace direction="column" size={0}>
            <span>Design system</span>
            <small>Project overview</small>
          </MpSpace>
        }
        extra={<MpButton onClick={() => Message.success({ content: "Followed projects" })}>Follow</MpButton>}
        footer={
          <>
            <MpDivider spacing={[0, 16]} />
            <MpGrid cols={1} rowGap={16}>
              <MpGrid.Item>
                <MpSpace justify="space-between" size="xs" wrap>
                  <small>Project ID DS-001</small>
                  <small>Updated today</small>
                </MpSpace>
              </MpGrid.Item>
              <MpGrid.Item>
                <MpButton block status="primary" onClick={() => Message.info({ content: "Create a task" })}>
                  Create task
                </MpButton>
              </MpGrid.Item>
            </MpGrid>
          </>
        }
      >
        <span>Shared design guidelines and component resources for the team.</span>
        <MpCell title="Owner" extra={"Alex"} />
        <MpCell title="Team" extra={"Design platform"} />
        <MpDivider />
        <MpGrid cols={3} colGap={12}>
          <MpGrid.Item>
            <MpStatistic title="Component" value={48} tabularNums />
          </MpGrid.Item>
          <MpGrid.Item>
            <MpStatistic title="Active" value={12} tabularNums />
          </MpGrid.Item>
          <MpGrid.Item>
            <MpStatistic title="Member" value={8} tabularNums />
          </MpGrid.Item>
        </MpGrid>
      </MpPageHeader>
    </MpCard>
  );
}
