import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PageHeaderComplete() {
  return (
    <MpCard variant="outline" size="sm">
      <MpPageHeader
        showBack
        onBack={() => Message.info({ content: "点击返回" })}
        header={
          <MpBreadcrumb>
            <MpBreadcrumb.Item>工作台</MpBreadcrumb.Item>
            <MpBreadcrumb.Item>项目</MpBreadcrumb.Item>
          </MpBreadcrumb>
        }
        avatar={
          <MpAvatar shape="square" size={32}>
            D
          </MpAvatar>
        }
        title={
          <MpSpace direction="column" size={0}>
            <span>设计系统</span>
            <small>项目概览</small>
          </MpSpace>
        }
        extra={<MpButton onClick={() => Message.success({ content: "已关注项目" })}>关注</MpButton>}
        footer={
          <>
            <MpDivider spacing={[0, 16]} />
            <MpGrid cols={1} rowGap={16}>
              <MpGrid.Item>
                <MpSpace justify="space-between" size="xs" wrap>
                  <small>项目编号 DS-001</small>
                  <small>最近更新：今天</small>
                </MpSpace>
              </MpGrid.Item>
              <MpGrid.Item>
                <MpButton block status="primary" onClick={() => Message.info({ content: "点击创建任务" })}>
                  创建任务
                </MpButton>
              </MpGrid.Item>
            </MpGrid>
          </>
        }
      >
        <span>统一设计规范与组件资源，帮助团队高效协作。</span>
        <MpCell title="负责人" extra={"林晓"} />
        <MpCell title="所属团队" extra={"设计平台"} />
        <MpDivider />
        <MpGrid cols={3} colGap={12}>
          <MpGrid.Item>
            <MpStatistic title="组件" value={48} tabularNums />
          </MpGrid.Item>
          <MpGrid.Item>
            <MpStatistic title="进行中" value={12} tabularNums />
          </MpGrid.Item>
          <MpGrid.Item>
            <MpStatistic title="成员" value={8} tabularNums />
          </MpGrid.Item>
        </MpGrid>
      </MpPageHeader>
    </MpCard>
  );
}
