## API

从 `@maple-design/ui-react/rate` 导入 `Rate`、`RateProps` 和 `RateInstance`。样式入口为 `@maple-design/ui-react/rate/style`。可通过 `ariaLabel` 或原生 `aria-label` 为评分控件命名。

### Rate Props

连续操作时，非受控模式沿用即时更新的本地评分，受控模式使用父组件已接受的评分。弹层延迟编辑（`editMode="popup"`）中确认草稿后才发布正式值；取消弹层后，已排队的点击和按键事件会被丢弃。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控当前评分值。 | `number \| null` | `undefined` |
| `defaultValue` | 非受控初始评分值。 | `number` | `0` |
| `count` | 评分图标总数量。 | `number \| string` | `5` |
| `allowHalf` | 是否允许 `0.5` 半星步进选择。 | `boolean` | `false` |
| `grading` | 是否开启五档表情分级模式。 | `boolean` | `false` |
| `clearable` | 再次点击当前相同分值（或弹层点击清空）时是否允许清空评分。 | `boolean` | `false` |
| `emptyValue` | 清空操作提交的分值覆盖项。 | `number \| null \| (() => number \| null)` | `undefined` |
| `emptyValues` | 自定义判为空值的列表。 | `readonly unknown[]` | - |
| `disabled` | 是否禁用评分交互。 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 是否设为只读展示，禁止修改分值。 | `boolean` | `undefined` |
| `ariaLabel` | 评分控件无障碍名称。 | `string` | - |
| `color` | 激活图标颜色，支持单一颜色或按分值阈值分段映射的颜色对象。 | `string \| Record<string, string>` | - |
| `emptyColor` | 未激活空态图标颜色。 | `string` | - |
| `disabledColor` | 禁用状态下激活图标颜色。 | `string` | - |
| `size` | 单个评分图标尺寸。 | `number \| string` | - |
| `gap` | 相邻评分图标之间的间距。 | `number \| string` | - |
| `ripple` | 点击评分项时是否显示水波纹反馈。 | `boolean` | `true` |
| `editMode` | 编辑方式：直接点选或移动端弹层草稿编辑。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑确认前执行的异步守卫，可返回布尔值、Promise 或调用 `done`，并通过 `context.signal` 处理取消。 | `FormBeforeFieldCommit` | - |
| `readPretty` | 是否切换为纯阅读展示态。 | `boolean` | `undefined` |
| `emptyText` | 阅读态下空值的占位文案。 | `string` | - |

### Rate Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `string \| ComponentType` | 满分激活状态的图标名称或图标组件。 |
| `halfIcon` | `string \| ComponentType` | 半分激活状态的图标名称或图标组件。 |
| `emptyIcon` | `string \| ComponentType` | 未激活空态的图标名称或图标组件。 |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | 根据序号、当前分值与激活态自定义每个评分项的字符或节点内容。 |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容。 |

### Rate Events

分值变更时，`onValueChange` 先于 `onChange` 调用。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | 评分值请求更新时首先触发。 |
| `onChange` | `(value: number \| null) => void` | 评分值提交更新后触发，在 `onValueChange` 之后执行。 |
| `onHoverChange` | `(value: number \| null) => void` | 指针悬停预览分值变化或离开（恢复 `0`）时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |

### Rate Methods

通过 `ref` 获取 `RateInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦评分控件或当前延迟编辑弹层。 |
| `blur` | `() => void` | 移出评分控件或延迟编辑弹层的焦点。 |

## Types

```ts
import {
  Rate,
  type RateCharacterSlotProps,
  type RateColor,
  type RateEmits,
  type RateExpose,
  type RateIcon,
  type RateInstance,
  type RateProps,
  type RateReadSlotProps,
  type RateSlots,
} from '@maple-design/ui-react'
```

```ts
export type RateColor = string | Record<string, string>
export type RateIcon = string | ComponentType
export type RateInstance = RateExpose
```

## CSS Variables

Cedar 默认使用金色星形与紧凑间距；Maple 默认使用主题主色与更大的触控间距。两端同名 CSS 变量具有相同用途，默认值可以不同。

`transition-duration` 控制 hover/颜色过渡，`scale-duration` 控制选中动画，`transition-timing-function` 控制缓动。低动态偏好下关闭非必要动画；`size` / `gap` Prop 会覆盖当前实例的对应 Token。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-rate-action-padding` | `4px` | `padding` |
| `--mp-rate-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-active-scale` | `1.2` | `transform` |
| `--mp-rate-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-rate-empty-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-rate-error-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-rate-color-focus` | `var(--mp-sys-color-action-primary)` | 组件样式 |
| `--mp-rate-focus-offset` | `2px` | 组件样式 |
| `--mp-rate-focus-width` | `2px` | 组件样式 |
| `--mp-rate-gap` | `0px` | `margin-inline-end` |
| `--mp-rate-min-height` | `0px` | `min-height` |
| `--mp-rate-scale-duration` | `250ms` | `animation` |
| `--mp-rate-size` | `24px` | `font-size` |
| `--mp-rate-status-danger-color` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-rate-status-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-rate-status-info-color` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-rate-status-primary-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-rate-status-success-color` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-rate-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-rate-status-warning-color` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-rate-transition-duration` | `250ms` | `transition` |
| `--mp-rate-transition-timing-function` | `ease` | `animation`, `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-rate-action-padding: 4px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
