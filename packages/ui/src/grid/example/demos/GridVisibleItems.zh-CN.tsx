import { useState } from "react";
import { resolveItemData, setItemVisible } from "@maple-design/ui-react/grid/utils";

const regions = ["北区", "东区", "南区", "西区"];

export default function GridVisibleItems() {
  const [cols, setCols] = useState(3);
  const [collapsed, setCollapsed] = useState(true);
  const itemDataList = [...regions.map(() => ({ span: 1, offset: 0 })), { span: 1, offset: 0, suffix: true }]
    .map(item => resolveItemData(cols, item));
  const { displayIndexList } = setItemVisible({ cols, collapsed, collapsedRows: 1, itemDataList });
  const visibleRegions = displayIndexList.flatMap(index => regions[index] === undefined ? [] : [regions[index]]);

  return (
    <MpSpace direction="column" size={12} aria-label="计算网格可见区域">
      <MpRadioGroup
        value={cols}
        variant="enclosed"
        size="sm"
        aria-label="列数"
        options={[{ label: "3 列", value: 3 }, { label: "5 列", value: 5 }]}
        onValueChange={value => setCols(Number(value ?? 3))}
      />
      <MpGrid cols={cols} colGap={8} collapsed={collapsed} collapsedRows={1}>
        {regions.map(region => <MpGrid.Item key={region}>{region}</MpGrid.Item>)}
        <MpGrid.Item suffix>
          <MpButton size="sm" variant="outline" onClick={() => setCollapsed(next => !next)} aria-expanded={!collapsed}>
            {collapsed ? "展开区域" : "折叠区域"}
          </MpButton>
        </MpGrid.Item>
      </MpGrid>
      <p style={{ margin: 0 }}>可见区域 <output>{visibleRegions.join(" / ")}</output></p>
    </MpSpace>
  );
}
