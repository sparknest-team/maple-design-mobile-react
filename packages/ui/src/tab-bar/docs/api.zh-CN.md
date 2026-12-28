## API

从 `@maple-design/ui-react/tab-bar` 导入 `TabBar`（含 `TabBar.Item`）、具名组件 `TabBarItem` 及公开类型 `TabBarProps`、`TabBarItemProps`、`TabBarBeforeChange`、`TabBarVariant`、`TabBarInstance`、`TabBarItemInstance`（根入口与组件子入口均导出）。按需加载样式时导入 `@maple-design/ui-react/tab-bar/style`。

### TabBar Props

`TabBar` 的 `ref`（类型 `TabBarInstance`）指向底层 `HTMLDivElement`。配置悬浮操作按钮（`fab`）时，偶数个选项居中摆放，奇数个选项摆放在阅读方向末端。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控激活项标识（`name` 或从 `0` 开始的序号）。 | `string \| number` | `undefined` |
| `defaultValue` | 非受控初始激活项标识。 | `string \| number` | `0` |
| `variant` | 底栏外观变体：标准底栏或胶囊高亮样式。 | `'standard' \| 'pill'` | `'standard'` |
| `fixed` | 是否将底栏固定在视口底部。 | `boolean` | `false` |
| `placeholder` | `fixed` 开启时是否在原文档流预留与底栏实测高度一致的占位空间。 | `boolean` | `false` |
| `safeArea` | 是否叠加底部安全区内边距。 | `boolean` | `false` |
| `border` | 是否显示底栏顶部分隔边框线。 | `boolean` | `false` |
| `zIndex` | 自定义底栏叠放层级。 | `number \| string` | - |
| `activeColor` | 覆盖选中项的图标与文字颜色。 | `string` | - |
| `inactiveColor` | 覆盖未选中项的图标与文字颜色。 | `string` | - |
| `loading` | 外部受控加载开启时显示等待反馈并禁用所有选项切换。 | `boolean` | `false` |
| `beforeChange` | 切换守卫函数或函数数组，接收目标 `active` 标识；所有结果均为真值时才接受切换，后发起的切换请求会取代先发起的未完成请求。 | `TabBarBeforeChange \| readonly TabBarBeforeChange[]` | `undefined` |
| `fabProps` | 透传给悬浮操作按钮（FAB）的 `Button` 属性。 | `ButtonProps` | - |

### TabBar Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabBar.Item`（或 `TabBarItem`）子选项列表。 |
| `fab` | `ReactNode` | 悬浮操作按钮（FAB）内容节点。 |

### TabBar Events

切换获准通过后，先执行 `onValueChange`，再执行 `onChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(active: string \| number) => void` | 切换获守卫接受后首先触发的值更新提议回调。 |
| `onChange` | `(active: string \| number) => void` | 切换获守卫接受后触发的变更通知，在 `onValueChange` 之后调用。 |
| `onGuardError` | `(error: unknown, target: string \| number) => void` | 当前有效切换请求中的 `beforeChange` 同步抛错或返回被拒绝的 Promise 时触发。 |
| `onFabClick` | `() => void` | 点击悬浮操作按钮（FAB）时触发。 |

### TabBarItem Props

`TabBar.Item`（同 `TabBarItem`）的选中状态通过原生按钮 `aria-pressed` 暴露，`ref`（类型 `TabBarItemInstance`）指向底层 `HTMLButtonElement`。数字和字符串类型的 `name` 被视为不同的独立标识。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 显式选项标识；省略时使用该项在栏内从 `0` 开始的位置序号。 | `string \| number` | - |
| `label` | 选项显示的纯文本标签（传入 `children` 时被 `children` 替换）。 | `string` | - |
| `icon` | 已注册的内置图标名称。 | `string` | - |
| `badge` | 传 `true` 显示小红点，或传 `BadgeProps` 对象配置数字/文案徽标。 | `boolean \| BadgeProps` | `false` |
| `disabled` | 是否禁用当前单个选项。 | `boolean` | `false` |

### TabBarItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | 自定义选项标签内容或基于 `{ active }` 渲染的函数，优先级高于 `label`。 |
| `renderIcon` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | 自定义选项图标节点或基于 `{ active }` 渲染的函数，优先级高于 `icon`。 |

### TabBarItem Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(value: string \| number) => void` | 点击激活该选项（包括点击当前已选中的选项）时触发，接收其 `name` 或位置序号。 |

## Types

```ts
import {
  TabBarItem,
  TabBar,
  type TabBarBeforeChange,
  type TabBarInstance,
  type TabBarItemInstance,
  type TabBarItemProps,
  type TabBarProps,
  type TabBarVariant,
} from '@maple-design/ui-react'
```

```ts
export type TabBarVariant = "standard" | "pill"
export type TabBarBeforeChange = (active: Name) => unknown
export type TabBarInstance = HTMLDivElement
export type TabBarItemInstance = HTMLButtonElement
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

未传 `z-index` 时消费 `--mp-tab-bar-z-index`，因此局部主题覆盖可以生效；显式数值或 CSS 字符串属性优先。默认视觉层级为 `1`。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-tab-bar-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-tab-bar-border-color` | `var(--mp-sys-color-border-default)` | `border-top` |
| `--mp-tab-bar-fab-border-radius` | `50%` | `border-radius` |
| `--mp-tab-bar-fab-offset` | `4px` | `inset-inline-end`, `margin-inline-end` |
| `--mp-tab-bar-height` | `50px` | `height`, `inset-inline-end`, `margin-inline-end`, `margin-inline-start`, `width` |
| `--mp-tab-bar-item-background-color-active` | `transparent` | `background-color` |
| `--mp-tab-bar-item-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-tab-bar-item-color-focus` | `currentColor` | 组件样式 |
| `--mp-tab-bar-item-focus-offset` | `-2px` | 组件样式 |
| `--mp-tab-bar-item-focus-width` | `2px` | 组件样式 |
| `--mp-tab-bar-item-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-tab-bar-item-icon-margin-bottom` | `5px` | `margin-top` |
| `--mp-tab-bar-item-icon-size` | `22px` | `font-size` |
| `--mp-tab-bar-item-inactive-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-tab-bar-item-line-height` | `1` | `line-height` |
| `--mp-tab-bar-item-variant-background-color-active` | `color-mix(in srgb, var(--mp-sys-color-action-primary) 14%, var(--mp-tab-bar-background-color))` | `background-color` |
| `--mp-tab-bar-item-variant-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-tab-bar-item-variant-icon-container-border-radius` | `100px` | `border-radius` |
| `--mp-tab-bar-item-variant-icon-container-height` | `30px` | `height` |
| `--mp-tab-bar-item-variant-icon-container-max-width` | `58px` | `max-width` |
| `--mp-tab-bar-variant-height` | `66px` | `height` |
| `--mp-tab-bar-z-index` | `1` | 组件样式 |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-tab-bar-background-color: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
