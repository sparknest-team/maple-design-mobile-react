export default function CardBasics() {
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpCard title="项目概览" description="让团队成员保持同步。" />
      <MpCard
        title="项目概览"
        subtitle="今日更新"
        description="让团队成员保持同步。"
        topDivider
        bottomDivider
        titleAction={<MpButton size="sm">更多</MpButton>}
        footer={<MpButton status="primary">查看详情</MpButton>}
      >
        发布检查清单与项目动态。
      </MpCard>
    </MpSpace>
  );
}
