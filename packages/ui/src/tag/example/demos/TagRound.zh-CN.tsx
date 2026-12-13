export default function TagRound() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag shape="rounded" status="primary">
        圆角标签
      </MpTag>
      <MpTag shape="pill" variant="outline" status="success">
        胶囊描边
      </MpTag>
      <MpTag shape="pill" status="danger" closable>
        可关闭标签
      </MpTag>
    </MpSpace>
  );
}
