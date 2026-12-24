export default function CardContentSlots() {
  return (
    <MpCard
      topDivider
      bottomDivider
      cover={<div style={{ padding: 16 }}>Custom cover</div>}
      title={<strong>Custom title</strong>}
      titleAction={<MpButton size="sm">More</MpButton>}
      subtitle={<span>Custom subtitle</span>}
      description={<p style={{ margin: 0 }}>Custom description</p>}
      footer={<MpButton status="primary">Confirm</MpButton>}
    >
      Default content
    </MpCard>
  );
}
