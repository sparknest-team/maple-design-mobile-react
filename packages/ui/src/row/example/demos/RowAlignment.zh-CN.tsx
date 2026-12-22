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
          aria-label="主轴分布"
          value={justify}
          options={[
            { label: "起点", value: "start" },
            { label: "居中", value: "center" },
            { label: "两端", value: "space-between" },
          ]}
          onValueChange={next => {
            if (next === "start" || next === "center" || next === "space-between") setJustify(next);
          }}
        />
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="交叉轴对齐"
          value={align}
          options={[
            { label: "起点", value: "start" },
            { label: "居中", value: "center" },
            { label: "末端", value: "end" },
            { label: "拉伸", value: "stretch" },
          ]}
          onValueChange={next => {
            if (next === "start" || next === "center" || next === "end" || next === "stretch") setAlign(next);
          }}
        />
      </MpSpace>
      <MpRow gutter={0} justify={justify} align={align} role="group" aria-label="行对齐预览"
        style={{ minHeight: 110, border: "1px solid currentColor" }}>
        <MpCol span={6}><div style={tile}>入库</div></MpCol>
        <MpCol span={6}><div style={{ ...tile, minHeight: 60 }}>出库</div></MpCol>
      </MpRow>
    </section>
  );
}
