export default function TagRound() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag round status="primary">
        圆角标签
      </MpTag>
      <MpTag round variant="outline" status="success">
        描边圆角
      </MpTag>
      <MpTag round status="danger" closable>
        可关闭标签
      </MpTag>
    </MpSpace>
  );
}
