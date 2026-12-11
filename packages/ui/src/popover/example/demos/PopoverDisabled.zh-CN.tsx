export default function PopoverDisabled() {
  return (
    <MpPopover disabled content={
      <>
        <MpCell>选项</MpCell>
        <MpCell>选项</MpCell>
        <MpCell>选项</MpCell>
      </>
    }>
      <MpButton status="primary" disabled>禁用气泡卡片</MpButton>
    </MpPopover>
  );
}
