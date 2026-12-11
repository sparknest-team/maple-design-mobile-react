export default function PopoverBasics() {
  return (
    <MpPopover title="Device status" content={
      <>
        <p>Device: production line A-03</p>
        <p>Status: running</p>
      </>
    }>
      <MpButton status="primary">Basic usage</MpButton>
    </MpPopover>
  );
}
