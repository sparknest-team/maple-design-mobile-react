export default function PopoverDisabled() {
  return (
    <MpPopover disabled content={
      <>
        <MpCell>Item</MpCell>
        <MpCell>Item</MpCell>
        <MpCell>Item</MpCell>
      </>
    }>
      <MpButton status="primary" disabled>Disable popover</MpButton>
    </MpPopover>
  );
}
