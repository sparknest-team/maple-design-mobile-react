export default function TagRound() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag shape="rounded" status="primary">
        Rounded tag
      </MpTag>
      <MpTag shape="pill" variant="outline" status="success">
        Pill outline
      </MpTag>
      <MpTag shape="pill" status="danger" closable>
        Closable tag
      </MpTag>
    </MpSpace>
  );
}
