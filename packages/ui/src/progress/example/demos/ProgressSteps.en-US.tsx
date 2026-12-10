export default function ProgressSteps() {
  return (
    <MpSpace direction="column" size="16px">
      <MpProgress steps={5} percent={40} />
      <MpProgress steps={10} percent={75} status="warning" size="lg" />
      <MpProgress steps={5} percent={100} />
    </MpSpace>
  );
}
