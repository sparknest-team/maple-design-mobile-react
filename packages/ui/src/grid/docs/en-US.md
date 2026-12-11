# Grid

A collapsed grid places items in document order and reserves room for suffixes. The item render function receives overflow when any items are collapsed.

```tsx
import { useState } from "react";

const regions = ["North", "East", "South", "West"];
export default function RegionCoverage() {
  const [collapsed, setCollapsed] = useState(true);
  return (
    <MpGrid cols={{ xs: 2, md: 4 }} rowGap={8} colGap={12} collapsed={collapsed}>
      {regions.map((region) => (
        <MpGrid.Item key={region}>{region}</MpGrid.Item>
      ))}
      <MpGrid.Item suffix>
        {({ overflow }) => (
          <button
            type="button"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed((value) => !value)}
          >
            {overflow ? "Show all regions" : "Show fewer regions"}
          </button>
        )}
      </MpGrid.Item>
    </MpGrid>
  );
}
```

## Grid props

| Prop | Type | Default | Behavior |
| --- | --- | --- | --- |
| cols | number or ResponsiveValue | 24 | Columns per row, rounded down with a minimum of 1. |
| rowGap, colGap | number or ResponsiveValue | 0 | Vertical and horizontal gaps in pixels. Negative gaps resolve to 0. |
| collapsed | boolean | false | Collapse items in document order. |
| collapsedRows | number | 1 | Row budget while collapsed, with a minimum of 1. |

## GridItem props

| Prop | Type | Default | Behavior |
| --- | --- | --- | --- |
| span | number or ResponsiveValue | 1 | Content columns. A zero span hides the item. |
| offset | number or ResponsiveValue | 0 | Columns reserved at the inline start, including in RTL layouts. |
| suffix | boolean | false | Place the item at the end of its row and reserve room for it when collapsed. |
| children | ReactNode or render function | — | The function receives { overflow } for controls such as an expand button. |

Grid.Item and GridItem reference the same component. Both components accept native div attributes and forward their refs to their div elements.

ResponsiveValue accepts xs, sm, md, lg, xl and xxl at minimum widths of 0, 576, 768, 992, 1200 and 1600 pixels. The largest matching configured breakpoint wins. Server rendering uses xs, then the client updates the layout for the actual viewport.

[Calculate visible items when collapsed](../example/demos/GridVisibleItems.en-US.tsx)
