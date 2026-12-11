import "@maple-design/ui-react/style";

export default function StyleTypographyDemo() {
  return (
    <section aria-labelledby="delivery-instructions">
      <h3 id="delivery-instructions" style={{ fontSize: "var(--mp-sys-font-size-lg)", fontWeight: "var(--mp-sys-font-weight-semibold)" }}>Delivery instructions</h3>
      <p style={{ fontSize: "var(--mp-sys-font-size-md)" }}>Show your pickup code when collecting the parcel.</p>
    </section>
  );
}
