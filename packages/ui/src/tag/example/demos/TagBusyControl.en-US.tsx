export default function TagBusyControl() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag loading status="primary">
        Loading label
      </MpTag>
      <MpTag loading status="success">
        Loading label
      </MpTag>
    </MpSpace>
  );
}
