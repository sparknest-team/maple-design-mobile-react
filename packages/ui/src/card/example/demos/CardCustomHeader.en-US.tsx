export default function CardCustomHeader() {
  return (
    <MpCard
      title="Fallback title"
      header={
        <header style={{ padding: 16 }}>
          <strong>Custom header</strong>
          <p style={{ margin: "4px 0 0" }}>Replaces the title and subtitle region.</p>
        </header>
      }
    >
      Card content
    </MpCard>
  );
}
