export default function TagBusyControl() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag loading status="primary">
        加载中标签
      </MpTag>
      <MpTag loading status="success">
        加载中标签
      </MpTag>
    </MpSpace>
  );
}
