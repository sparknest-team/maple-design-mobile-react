import { useState } from "react";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowLayout() {
  const [wrap, setWrap] = useState(true);
  const [gutter, setGutter] = useState(true);
  const [alignEnd, setAlignEnd] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={wrap} onChange={event => setWrap(event.target.checked)} /> Allow wrapping</label>
      <label><input type="checkbox" checked={gutter} onChange={event => setGutter(event.target.checked)} /> Use gutters</label>
      <label><input type="checkbox" checked={alignEnd} onChange={event => setAlignEnd(event.target.checked)} /> Align along the bottom</label>
      <div style={{ overflowX: "auto", padding: 12 }}>
        <MpRow wrap={wrap} gutter={gutter ? [20, 12] : 0} align={alignEnd ? "end" : "start"}
          role="group" aria-label="Layout comparison" style={{ minHeight: 124 }}>
          <MpCol span={10}><div style={tile}>Receive</div></MpCol>
          <MpCol span={10}><div style={{ ...tile, minHeight: 64 }}>Inspect</div></MpCol>
          <MpCol span={10}><div style={tile}>Store</div></MpCol>
        </MpRow>
      </div>
    </section>
  );
}
