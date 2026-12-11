const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function ColFlex() {
  return (
    <MpRow gutter={0} wrap={false} role="group" aria-label="Flexible widths">
      <MpCol flex={1}><div style={tile}>1</div></MpCol>
      <MpCol flex={2}><div style={tile}>2</div></MpCol>
      <MpCol flex="88px"><div style={tile}>88px</div></MpCol>
    </MpRow>
  );
}
