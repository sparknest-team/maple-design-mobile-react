export default function ProgressIndeterminateLine() {
  return (
    <MpSpace direction="column" size={["3vh", "3vh"]}>
      <MpProgress indeterminate />
      <MpProgress indeterminate status="info" />
      <MpSpace wrap justify="space-between">
        <MpProgress mode="circle" indeterminate size="18vmin" />
        <MpProgress mode="circle" status="info" indeterminate size="18vmin" />
      </MpSpace>
    </MpSpace>
  );
}
