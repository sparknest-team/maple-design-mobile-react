import { useState } from "react";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function ColSpan() {
  const [span, setSpan] = useState(8);
  const [offset, setOffset] = useState(4);
  const [rtl, setRtl] = useState(false);
  return (
    <section style={{ display: "grid", gap: 12 }}>
      <div>Span <MpRadio.Group aria-label="Span" editMode="direct" value={span}
        options={[4, 8, 12]} onValueChange={value => setSpan(Number(value))} /></div>
      <div>Offset <MpRadio.Group aria-label="Offset" editMode="direct" value={offset}
        options={[0, 4, 8]} onValueChange={value => setOffset(Number(value))} /></div>
      <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> Right to left</label>
      <MpRow gutter={12} dir={rtl ? "rtl" : "ltr"} role="group" aria-label="Column offset preview">
        <MpCol span={span} offset={offset}><div style={tile}>{span} / +{offset}</div></MpCol>
        <MpCol span={4}><div style={tile}>4</div></MpCol>
      </MpRow>
    </section>
  );
}
