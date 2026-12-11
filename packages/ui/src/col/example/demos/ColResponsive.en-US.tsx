const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function ColResponsive() {
  return (
    <MpRow gutter={8} role="group" aria-label="Responsive columns" style={{ marginInline: 0 }}>
      <MpCol span={24} md={{ span: 10, offset: 2 }}>
        <div style={tile}>Project summary</div>
      </MpCol>
      <MpCol span={0} md={{ span: 8, order: -1 }}>
        <div style={tile}>Supplementary metrics</div>
      </MpCol>
    </MpRow>
  );
}
