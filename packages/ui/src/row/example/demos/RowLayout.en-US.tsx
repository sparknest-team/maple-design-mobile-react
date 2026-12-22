import { useState } from "react";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowLayout() {
  const [wrap, setWrap] = useState(true);
  const [gutter, setGutter] = useState(true);
  const [alignEnd, setAlignEnd] = useState(false);
  return (
    <section>
      <MpSpace wrap>
        <MpCheckbox checked={wrap} onValueChange={next => setWrap(next === true)}>Allow wrapping</MpCheckbox>
        <MpCheckbox checked={gutter} onValueChange={next => setGutter(next === true)}>Use gutters</MpCheckbox>
        <MpCheckbox checked={alignEnd} onValueChange={next => setAlignEnd(next === true)}>Align along the bottom</MpCheckbox>
      </MpSpace>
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
