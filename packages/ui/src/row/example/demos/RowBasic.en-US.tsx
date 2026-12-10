const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowBasic() {
  return (
    <MpRow gutter={12}>
      <MpCol span={8}><div style={tile}>Receive · 8</div></MpCol>
      <MpCol span={8}><div style={tile}>Inspect · 8</div></MpCol>
      <MpCol span={8}><div style={tile}>Store · 8</div></MpCol>
    </MpRow>
  );
}
