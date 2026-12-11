import { useState } from "react";
import type { RowAlign, RowJustify } from "@maple-design/ui-react/row";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowAlignment() {
  const [justify, setJustify] = useState<RowJustify>("start");
  const [align, setAlign] = useState<RowAlign>("start");
  return (
    <section>
      <label>主轴分布 <select value={justify} onChange={event => setJustify(event.target.value as RowJustify)}>
        <option value="start">起点</option><option value="center">居中</option>
        <option value="space-between">两端</option>
      </select></label>
      <label>交叉轴对齐 <select value={align} onChange={event => setAlign(event.target.value as RowAlign)}>
        <option value="start">起点</option><option value="center">居中</option>
        <option value="end">末端</option><option value="stretch">拉伸</option>
      </select></label>
      <MpRow gutter={0} justify={justify} align={align} role="group" aria-label="行对齐预览"
        style={{ minHeight: 110, border: "1px solid currentColor" }}>
        <MpCol span={6}><div style={tile}>入库</div></MpCol>
        <MpCol span={6}><div style={{ ...tile, minHeight: 60 }}>出库</div></MpCol>
      </MpRow>
    </section>
  );
}
