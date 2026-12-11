export default function ProgressLoop() {
  return (
    <MpSpace direction="column" size="16px">
      <MpProgress indeterminate aria-label="Loading" />
      <MpProgress mode="circle" indeterminate aria-label="Loading" />
      <MpProgress percent={60} animation />
    </MpSpace>
  );
}
