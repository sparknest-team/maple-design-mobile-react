import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function PageHeaderDemo() {
  return (
    <MpCard variant="outline" size="sm">
      <MpPageHeader
        showBack
        backButtonAriaLabel="Back to projects"
        onBack={() => Message.info({ content: "Go back" })}
        title={
          <MpSpace direction="column" size={0}>
            <h2 style={{ margin: 0, font: "inherit", paddingBottom: "0.3rem", borderBottom: "1px solid #2e2e32" }}>Design system</h2>
            <small>Project overview</small>
          </MpSpace>
        }
        extra={<MpButton onClick={() => Message.success({ content: "Followed projects" })}>Follow</MpButton>}
        footer={
          <MpButton block status="primary" onClick={() => Message.info({ content: "Create a task" })}>
            Create task
          </MpButton>
        }
      />
    </MpCard>
  );
}
