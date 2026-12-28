## API

从 `@maple-design/ui-react/collapse` 导入 `Collapse` 与 `CollapseItem`（或使用 `Collapse.Item`），从 `@maple-design/ui-react/collapse/style` 导入样式。

### Collapse Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控展开面板的 `name` 数组。 | `(string \| number)[]` | - |
| `defaultValue` | 非受控初始展开面板的 `name` 数组。 | `(string \| number)[]` | `[]` |
| `accordion` | 是否开启手风琴模式（最多同时展开一项）。 | `boolean` | `false` |
| `showExpandIcon` | 是否显示面板展开箭头图标（子项可单独覆盖）。 | `boolean` | `true` |
| `expandIconPosition` | 展开图标相对于标题的位置。 | `"left" \| "right"` | `"left"` |
| `bordered` | 是否渲染外边框。 | `boolean` | `true` |
| `divider` | 是否渲染面板项之间的分隔线。 | `boolean` | `true` |
| `offset` | 展开项与其他项之间是否留出间距偏移。 | `boolean` | `false` |
| `destroyOnHide` | 收起过渡动画结束后是否卸载面板内容（子项可单独设置）。 | `boolean` | `false` |
| `flush` | 取消面板内容区内边距（保留标题栏内边距）；子项可通过同名属性单独覆盖。 | `boolean` | `false` |

### Collapse Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | 自定义全局展开图标渲染函数；若子项同时提供了 `expandIcon`，以子项为准。 |
| `children` | `ReactNode` | `Collapse.Item` 子面板列表。 |

### Collapse Events

每次展开项变更时，先触发 `onValueChange` 报告提议的新展开列表，随后触发 `onChange` 报告同一提议及触发事件。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(names: (string \| number)[]) => void` | 展开面板列表变化时触发。 |
| `onChange` | `(names: (string \| number)[], event: Event) => void` | 展开面板列表变化时触发，同时传入触发事件。 |

### Collapse Methods

通过 `ref` 获取 `CollapseInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| "inverse"; skipDisabled?: boolean }) => void` | 按当前生效配置批量展开（`true`）、收起（`false`）或反选（`"inverse"`）所有已注册面板；`skipDisabled` 为 `true` 时保留禁用项当前展开状态。在 `accordion` 手风琴模式下不执行任何操作。 |

### CollapseItem Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 面板项唯一标识符（必填）。 | `string \| number` | - |
| `headingLevel` | 将标题包装为对应级别的语义标题（`<h1>`–`<h6>`）。 | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `region` | 是否将展开内容容器声明为带有关联名称的无障碍 `region` 地标。 | `boolean` | `true` |
| `disabled` | 是否禁用当前面板项的标题切换交互。 | `boolean` | `false` |
| `showExpandIcon` | 是否显示当前项的展开图标。 | `boolean` | `true` |
| `destroyOnHide` | 当前面板项在收起过渡完成后是否卸载内容。 | `boolean` | `false` |
| `flush` | 单独覆盖当前面板项是否取消内容区内边距；未传时继承 `Collapse` 的 `flush`。 | `boolean` | - |

### CollapseItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 面板头部主标题内容。 |
| `extra` | `ReactNode` | 面板头部尾侧独立于标题折叠切换之外的附加操作区内容。 |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | 当前面板项专属的展开图标渲染函数，优先级高于外层 `Collapse` 的 `expandIcon`。 |
| `children` | `ReactNode` | 面板展开时呈现的主体内容。 |

### CollapseItem Methods

`ref`（类型 `CollapseItemInstance`）指向当前折叠项根部原生 `HTMLDivElement`。

## Types

```ts
import {
  CollapseItem,
  Collapse,
  type CollapseActiveNames,
  type CollapseExpandIconPosition,
  type CollapseExpandIconSlotProps,
  type CollapseInstance,
  type CollapseItemInstance,
  type CollapseItemProps,
  type CollapseItemSlots,
  type CollapseName,
  type CollapseProps,
  type CollapseSlots,
  type CollapseToggleAllOptions,
} from '@maple-design/ui-react'
```

```ts
export type CollapseName = string | number
export type CollapseActiveNames = CollapseName[]
export type CollapseExpandIconPosition = "left" | "right"
export type CollapseItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-collapse-border-color` | `var(--mp-sys-surface-card-border-color)` | `border` |
| `--mp-collapse-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-collapse-border-width` | `var(--mp-sys-surface-card-border-width)` | `border`, `margin-top` |
| `--mp-collapse-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-collapse-content-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-collapse-content-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-collapse-content-padding-vertical` | `10px` | `padding` |
| `--mp-collapse-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-collapse-content-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-collapse-expand-icon` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-collapse-expand-icon-active-transform` | `rotate(-180deg)` | `transform` |
| `--mp-collapse-expand-icon-right-active-transform` | `rotate(-180deg)` | `transform` |
| `--mp-collapse-expand-icon-right-transform` | `rotate(0deg)` | `transform` |
| `--mp-collapse-expand-icon-size` | `16px` | `font-size` |
| `--mp-collapse-expand-icon-spacing-text` | `8px` | `gap` |
| `--mp-collapse-expand-icon-transform` | `rotate(0deg)` | `transform` |
| `--mp-collapse-color-focus` | `currentColor` | 组件样式 |
| `--mp-collapse-focus-offset` | `-2px` | 组件样式 |
| `--mp-collapse-focus-width` | `2px` | 组件样式 |
| `--mp-collapse-item-border-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-collapse-item-border-width` | `1px` | `border-bottom` |
| `--mp-collapse-item-margin-top` | `16px` | `margin-top` |
| `--mp-collapse-line-height` | `1.5` | `line-height` |
| `--mp-collapse-motion-duration` | `0.25s` | `transition` |
| `--mp-collapse-motion-easing` | `ease` | `transition` |
| `--mp-collapse-title-background-color` | `var(--mp-sys-color-surface-default)` | `background`, `background-color` |
| `--mp-collapse-title-background-color-active` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-collapse-title-background-color-disabled` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-collapse-title-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-collapse-title-font-weight-active` | `500` | `font-weight` |
| `--mp-collapse-title-line-height` | `24px` | `line-height` |
| `--mp-collapse-title-padding-horizontal` | `16px` | `padding` |
| `--mp-collapse-title-padding-vertical` | `10px` | `padding` |
| `--mp-collapse-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-collapse-title-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-collapse-border-color: var(--mp-sys-surface-card-border-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 颜色

Collapse 的公开颜色变量使用 system 语义作为默认值，Maple 与 Cedar 保持一致：

| 变量 | 默认语义 |
| --- | --- |
| `--mp-collapse-border-color` | `--mp-sys-color-border-default` |
| `--mp-collapse-title-background-color` | `--mp-sys-color-surface-default` |
| `--mp-collapse-title-background-color-active` | `--mp-sys-color-surface-default` |
| `--mp-collapse-title-background-color-disabled` | `--mp-sys-color-surface-default` |
| `--mp-collapse-title-text-color` | `--mp-sys-color-content-primary` |
| `--mp-collapse-title-text-color-disabled` | `--mp-sys-color-content-disabled` |
| `--mp-collapse-content-text-color` | `--mp-sys-color-content-primary` |
| `--mp-collapse-content-text-color-disabled` | `--mp-sys-color-content-disabled` |
| `--mp-collapse-content-background-color` | `--mp-sys-color-surface-muted` |
| `--mp-collapse-expand-icon` | `var(--mp-sys-color-content-secondary)` |
| `--mp-collapse-item-border-color` | `--mp-sys-color-border-default` |

#### 减少动态效果

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；插槽内自定义动画由应用自行控制。
