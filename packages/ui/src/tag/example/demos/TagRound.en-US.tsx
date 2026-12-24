export default function TagRound() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag shape="pill" status="primary">
        Pill tag
      </MpTag>
      <MpTag shape="pill" variant="outline" status="success">
        Pill outline
      </MpTag>
      <MpTag shape="rounded" status="danger" closable>
        Rounded tag
      </MpTag>
    </MpSpace>
  );
}
