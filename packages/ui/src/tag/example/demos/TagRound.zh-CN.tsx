export default function TagRound() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag shape="pill" status="primary">
        胶囊标签
      </MpTag>
      <MpTag shape="pill" variant="outline" status="success">
        描边胶囊
      </MpTag>
      <MpTag shape="rounded" status="danger" closable>
        常规圆角
      </MpTag>
    </MpSpace>
  );
}
