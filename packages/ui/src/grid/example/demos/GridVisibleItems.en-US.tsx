import { useState } from "react";
import { resolveItemData, setItemVisible } from "@maple-design/ui-react/grid/utils";

const regions = ["North", "East", "South", "West"];

export default function GridVisibleItems() {
  const [cols, setCols] = useState(3);
  const [collapsed, setCollapsed] = useState(true);
  const itemDataList = [...regions.map(() => ({ span: 1, offset: 0 })), { span: 1, offset: 0, suffix: true }]
    .map(item => resolveItemData(cols, item));
  const { displayIndexList } = setItemVisible({ cols, collapsed, collapsedRows: 1, itemDataList });
  const visibleRegions = displayIndexList.flatMap(index => regions[index] === undefined ? [] : [regions[index]]);

  return (
    <MpSpace direction="column" size={12} aria-label="Calculate visible grid items">
      <MpRadioGroup
        value={cols}
        variant="enclosed"
        size="sm"
        aria-label="Columns"
        options={[{ label: "3 cols", value: 3 }, { label: "5 cols", value: 5 }]}
        onValueChange={value => setCols(Number(value ?? 3))}
      />
      <MpGrid cols={cols} colGap={8} collapsed={collapsed} collapsedRows={1}>
        {regions.map(region => <MpGrid.Item key={region}>{region}</MpGrid.Item>)}
        <MpGrid.Item suffix>
          <MpButton size="sm" variant="outline" onClick={() => setCollapsed(next => !next)} aria-expanded={!collapsed}>
            {collapsed ? "Expand regions" : "Collapse regions"}
          </MpButton>
        </MpGrid.Item>
      </MpGrid>
      <p style={{ margin: 0 }}>Visible regions <output>{visibleRegions.join(" / ")}</output></p>
    </MpSpace>
  );
}
