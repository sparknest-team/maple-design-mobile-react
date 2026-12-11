import { useState } from "react";
import type { RowAlign, RowJustify } from "@maple-design/ui-react/row";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowAlignment() {
  const [justify, setJustify] = useState<RowJustify>("start");
  const [align, setAlign] = useState<RowAlign>("start");
  return (
    <section>
      <label>Justification <select value={justify} onChange={event => setJustify(event.target.value as RowJustify)}>
        <option value="start">Start</option><option value="center">Center</option>
        <option value="space-between">Space between</option>
      </select></label>
      <label>Alignment <select value={align} onChange={event => setAlign(event.target.value as RowAlign)}>
        <option value="start">Start</option><option value="center">Center</option>
        <option value="end">End</option><option value="stretch">Stretch</option>
      </select></label>
      <MpRow gutter={0} justify={justify} align={align} role="group" aria-label="Row alignment preview"
        style={{ minHeight: 110, border: "1px solid currentColor" }}>
        <MpCol span={6}><div style={tile}>Inbound</div></MpCol>
        <MpCol span={6}><div style={{ ...tile, minHeight: 60 }}>Outbound</div></MpCol>
      </MpRow>
    </section>
  );
}
