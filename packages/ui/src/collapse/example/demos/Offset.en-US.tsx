import { useState } from "react";
import type { CollapseActiveNames } from "@maple-design/ui-react/collapse";

export default function Offset() {
  const [offset, setOffset] = useState(true);
  const [activeNames, setActiveNames] = useState<CollapseActiveNames>([
    "1",
    "2",
  ]);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpCheckbox checked={offset} onValueChange={next => setOffset(next === true)}>
        Show offset
      </MpCheckbox>
      <MpCollapse value={activeNames} onChange={setActiveNames} offset={offset}>
        <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="2">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="3">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
