export default function ProgressLoop() {
  return (
    <MpSpace direction="column" size="16px">
      <MpProgress indeterminate aria-label="加载中" />
      <MpProgress mode="circle" indeterminate aria-label="加载中" />
      <MpProgress percent={60} animation />
    </MpSpace>
  );
}
