export default function TagRound() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag round status="primary">
        Rounded tag
      </MpTag>
      <MpTag round variant="outline" status="success">
        Rounded outline
      </MpTag>
      <MpTag round status="danger" closable>
        Closable tag
      </MpTag>
    </MpSpace>
  );
}
