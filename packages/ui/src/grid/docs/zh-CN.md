# 网格

折叠时按子项的实际顺序排布，保留后缀的位置。子项的渲染函数通过 overflow 判断是否有内容被折叠。

```tsx
import { useState } from "react";

const regions = ["北区", "东区", "南区", "西区"];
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
            {overflow ? "显示全部区域" : "收起区域"}
          </button>
        )}
      </MpGrid.Item>
    </MpGrid>
  );
}
```

## Grid 属性

| 属性 | 类型 | 默认值 | 作用 |
| --- | --- | --- | --- |
| cols | number 或 ResponsiveValue | 24 | 每行列数，向下取整，最小为 1。 |
| rowGap、colGap | number 或 ResponsiveValue | 0 | 行间距和列间距，单位为像素。负值按 0 处理。 |
| collapsed | boolean | false | 根据实际子项顺序折叠网格。 |
| collapsedRows | number | 1 | 折叠时的行数，最小为 1。 |

## GridItem 属性

| 属性 | 类型 | 默认值 | 作用 |
| --- | --- | --- | --- |
| span | number 或 ResponsiveValue | 1 | 占用的内容列数。设为 0 可隐藏子项。 |
| offset | number 或 ResponsiveValue | 0 | 在行内起点预留的列数，支持从右向左的布局。 |
| suffix | boolean | false | 将子项放在行尾并在折叠时为它预留空间。 |
| children | ReactNode 或渲染函数 | — | 渲染函数接收 { overflow }，可用于展开按钮。 |

Grid.Item 和 GridItem 引用同一个组件。两个组件都支持原生 div 属性，ref 指向对应的 div 元素。

ResponsiveValue 可以分别设置 xs、sm、md、lg、xl 和 xxl，对应最小宽度 0、576、768、992、1200 和 1600 像素。优先采用当前宽度下已配置的最大断点。服务端首次渲染使用 xs，挂载后按实际视口更新。

[折叠时计算可见项](../example/demos/GridVisibleItems.zh-CN.tsx)
