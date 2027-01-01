## API

从 `@maple-design/ui-react/space` 导入 `Space` 及类型 `SpaceProps`、`SpaceSize`、`SpaceInstance`，从 `@maple-design/ui-react/space/style` 导入样式。

### Space Props

横向排列（`direction="row"`）的起点遵循当前原生阅读方向（LTR / RTL）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 间距尺寸：支持预设档位、像素数值、CSS 长度，或按 `[行间距, 列间距]` 传入长度二元组。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` |
| `direction` | 主轴排列方向：横向按行或纵向按列。 | `'row' \| 'column'` | `'row'` |
| `align` | 交叉轴对齐方式。 | `'flex-start' \| 'flex-end' \| 'center' \| 'baseline' \| 'stretch'` | 横排 `'center'`，竖排 `'stretch'` |
| `justify` | 主轴对齐方式。 | `'flex-start' \| 'flex-end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'flex-start'` |
| `wrap` | 是否允许子项在空间不足时换行。 | `boolean` | `false` |
| `block` | 是否占满整行宽度；设为 `false` 时切换为行内（`inline-flex`）布局。 | `boolean` | `true` |

### Space Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 需要统一间距排列的子项列表。 |
| `split` | `ReactNode` | 插入在相邻有效子项之间的分隔节点（最后一项之后不插入分隔节点，空 Fragment 或纯空白不生成分隔符）。 |

### Space Methods

通过 `ref`（类型 `SpaceInstance`）获取外层间距容器 `HTMLDivElement`。

## Types

```ts
import {
  Space,
  type SpaceInstance,
  type SpaceProps,
  type SpaceSize,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-space-size-lg-column-gap` | `var(--mp-sys-space-5)` | 组件样式 |
| `--mp-space-size-lg-row-gap` | `var(--mp-sys-space-6)` | 组件样式 |
| `--mp-space-size-md-column-gap` | `var(--mp-sys-space-4)` | 组件样式 |
| `--mp-space-size-md-row-gap` | `var(--mp-sys-space-5)` | 组件样式 |
| `--mp-space-size-sm-column-gap` | `var(--mp-sys-space-3)` | 组件样式 |
| `--mp-space-size-sm-row-gap` | `var(--mp-sys-space-4)` | 组件样式 |
| `--mp-space-size-xl-column-gap` | `var(--mp-sys-space-6)` | 组件样式 |
| `--mp-space-size-xl-row-gap` | `var(--mp-sys-space-8)` | 组件样式 |
| `--mp-space-size-xs-column-gap` | `var(--mp-sys-space-2)` | 组件样式 |
| `--mp-space-size-xs-row-gap` | `var(--mp-sys-space-2)` | 组件样式 |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-space-size-lg-column-gap: var(--mp-sys-space-5);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
