const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowNested() {
  return (
    <div style={{ padding: 14 }}>
      <MpRow gutter={[24, 8]} role="group" aria-label="Outer row">
        <MpCol span={14}>
          <div style={tile}>Operations</div>
          <MpRow gutter={[6, 20]} role="group" aria-label="Inner row" style={{ marginBlockStart: 8 }}>
            <MpCol span={12}><div style={tile}>Receive</div></MpCol>
            <MpCol span={12}><div style={tile}>Inspect</div></MpCol>
          </MpRow>
        </MpCol>
        <MpCol span={10}><div style={tile}>Notes</div></MpCol>
      </MpRow>
    </div>
  );
}
