const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowBasic() {
  return (
    <MpRow gutter={12}>
      <MpCol span={8}><div style={tile}>接收 · 8</div></MpCol>
      <MpCol span={8}><div style={tile}>核对 · 8</div></MpCol>
      <MpCol span={8}><div style={tile}>上架 · 8</div></MpCol>
    </MpRow>
  );
}
