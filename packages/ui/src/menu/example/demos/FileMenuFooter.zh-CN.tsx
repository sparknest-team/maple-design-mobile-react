export default function FileMenuFooter() {
  return (
    <MpMenu
      content={
        <>
          <MpMenuOption label="Option 1" />
          <MpMenuOption label="Option 2" />
        </>
      }
      footer={<div style={{ padding: "8px 12px" }}>自定义页脚</div>}
    >
      <MpButton>页脚</MpButton>
    </MpMenu>
  );
}
