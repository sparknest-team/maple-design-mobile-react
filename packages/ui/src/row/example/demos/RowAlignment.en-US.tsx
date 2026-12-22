import { useState } from "react";
import type { RowAlign, RowJustify } from "@maple-design/ui-react/row";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowAlignment() {
  const [justify, setJustify] = useState<RowJustify>("start");
  const [align, setAlign] = useState<RowAlign>("start");
  return (
    <section>
      <MpSpace direction="column" size={8} style={{ marginBottom: 8 }}>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Justification"
          value={justify}
          options={[
            { label: "Start", value: "start" },
            { label: "Center", value: "center" },
            { label: "Space between", value: "space-between" },
          ]}
          onValueChange={next => {
            if (next === "start" || next === "center" || next === "space-between") setJustify(next);
          }}
        />
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Alignment"
          value={align}
          options={[
            { label: "Start", value: "start" },
            { label: "Center", value: "center" },
            { label: "End", value: "end" },
            { label: "Stretch", value: "stretch" },
          ]}
          onValueChange={next => {
            if (next === "start" || next === "center" || next === "end" || next === "stretch") setAlign(next);
          }}
        />
      </MpSpace>
      <MpRow gutter={0} justify={justify} align={align} role="group" aria-label="Row alignment preview"
        style={{ minHeight: 110, border: "1px solid currentColor" }}>
        <MpCol span={6}><div style={tile}>Inbound</div></MpCol>
        <MpCol span={6}><div style={{ ...tile, minHeight: 60 }}>Outbound</div></MpCol>
      </MpRow>
    </section>
  );
}
