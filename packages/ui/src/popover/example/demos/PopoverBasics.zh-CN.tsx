export default function PopoverBasics() {
  return (
    <MpPopover title="设备状态" content={
      <>
        <p>设备：生产线 A-03</p>
        <p>状态：运行中</p>
      </>
    }>
      <MpButton status="primary">基本使用</MpButton>
    </MpPopover>
  );
}
