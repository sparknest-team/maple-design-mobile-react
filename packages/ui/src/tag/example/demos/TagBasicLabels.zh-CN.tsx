export default function TagBasicLabels() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag>默认</MpTag>
      <MpTag status="primary">主要</MpTag>
      <MpTag status="info">信息</MpTag>
      <MpTag status="success">成功</MpTag>
      <MpTag status="warning">警告</MpTag>
      <MpTag status="danger">危险</MpTag>
      <MpTag status="secondary">次要</MpTag>
      <MpTag status="tertiary">第三语义色</MpTag>
    </MpSpace>
  );
}
