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
        显示偏移
      </MpCheckbox>
      <MpCollapse value={activeNames} onChange={setActiveNames} offset={offset}>
        <MpCollapse.Item title="北京今日头条科技有限公司" name="1">
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="北京今日头条科技有限公司" name="2">
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
        <MpCollapse.Item title="北京今日头条科技有限公司" name="3">
          <div>北京今日头条科技有限公司</div>
        </MpCollapse.Item>
      </MpCollapse>
    </MpSpace>
  );
}
