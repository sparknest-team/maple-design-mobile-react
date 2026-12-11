import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PageHeaderDemo() {
  return (
    <MpCard variant="outline" size="sm">
      <MpPageHeader
        showBack
        backButtonAriaLabel="返回项目列表"
        onBack={() => Message.info({ content: "点击返回" })}
        title={
          <MpSpace direction="column" size={0}>
            <h2 style={{ margin: 0, font: "inherit", paddingBottom: "0.3rem", borderBottom: "1px solid #2e2e32" }}>设计系统</h2>
            <small>项目概览</small>
          </MpSpace>
        }
        extra={<MpButton onClick={() => Message.success({ content: "已关注项目" })}>关注</MpButton>}
        footer={
          <MpButton block status="primary" onClick={() => Message.info({ content: "点击创建任务" })}>
            创建任务
          </MpButton>
        }
      />
    </MpCard>
  );
}
