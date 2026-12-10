const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowNested() {
  return (
    <div style={{ padding: 14 }}>
      <MpRow gutter={[24, 8]} role="group" aria-label="外层行">
        <MpCol span={14}>
          <div style={tile}>运行状态</div>
          <MpRow gutter={[6, 20]} role="group" aria-label="内层行" style={{ marginBlockStart: 8 }}>
            <MpCol span={12}><div style={tile}>接收</div></MpCol>
            <MpCol span={12}><div style={tile}>核对</div></MpCol>
          </MpRow>
        </MpCol>
        <MpCol span={10}><div style={tile}>补充说明</div></MpCol>
      </MpRow>
    </div>
  );
}
