import "@maple-design/ui-react/style";

export default function StyleTypographyDemo() {
  return (
    <section aria-labelledby="delivery-instructions">
      <h3 id="delivery-instructions" style={{ fontSize: "var(--mp-sys-font-size-lg)", fontWeight: "var(--mp-sys-font-weight-semibold)" }}>配送说明</h3>
      <p style={{ fontSize: "var(--mp-sys-font-size-md)" }}>签收时请出示取件码。</p>
    </section>
  );
}
