## API

从 `@maple-design/ui-react/split-button` 导入 `SplitButton`、`SplitButtonProps`、`SplitButtonInstance`，从 `@maple-design/ui-react/split-button/style` 导入样式。

### SplitButton Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `disabled` | 同时禁用主操作按钮与菜单触发按钮。 | `boolean` | `false` |
| `size` | 按钮组整体尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 按钮组视觉外观变体。 | `ButtonGroupProps['variant']` | `'outline'` |
| `shape` | 分裂按钮组圆角形态。 | `ButtonGroupProps['shape']` | `'default'` |
| `status` | 按钮组语义状态色。 | `ButtonGroupProps['status']` | - |
| `color` | 自定义按钮背景/主题色。 | `string` | - |
| `textColor` | 自定义按钮文字颜色。 | `string` | - |
| `elevation` | 按钮组阴影层级。 | `boolean \| number` | - |
| `buttonProps` | 独立透传给左侧主操作按钮的 `Button` 属性。 | `ButtonProps` | - |
| `triggerButtonProps` | 独立透传给右侧下拉触发按钮的 `Button` 属性（可通过 `aria-label` 自定义触发按钮无障碍名称）。 | `ButtonProps` | - |
| `open` | 受控控制下拉菜单显隐。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始菜单显隐状态。 | `boolean` | `false` |
| `trigger` | 展开下拉菜单的触发事件。 | `MenuProps['trigger']` | `'click'` |
| `hideOnSelect` | 选中次要菜单操作后是否自动收起菜单。 | `boolean` | `true` |
| `placement` | 下拉菜单弹出方位。 | `MenuProps['placement']` | `'bottom'` |
| `popupContainer` | 下拉菜单挂载容器。 | `string \| HTMLElement \| false` | - |
| `popupMaxHeight` | 下拉菜单面板最大高度限制。 | `boolean \| number` | `true` |
| `popupClass` | 下拉菜单弹层附加类名。 | `MenuProps['popupClass']` | - |
| `offsetX` | 菜单水平方向定位偏移量。 | `number \| string` | `0` |
| `offsetY` | 菜单垂直方向定位偏移量。 | `number \| string` | `0` |

### SplitButton Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 左侧主操作按钮显示的标签内容。 |
| `content` | `ReactNode` | 下拉菜单面板内容，通常放置 `MenuOption` 声明次要操作列表。 |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | 右侧下拉触发按钮图标节点，或根据菜单当前打开状态 `open` 返回图标的渲染函数。 |

### SplitButton Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<ButtonInstance>) => void` | 点击左侧主操作按钮时触发。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | 在下拉菜单中选中次要操作项时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉菜单请求打开或关闭时触发。 |

### SplitButton Methods

通过 `ref` 获取 `SplitButtonInstance`。保存的 `open()` 调用会检查菜单触发按钮当前最新的禁用状态。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开次要操作下拉菜单（触发按钮未禁用时生效）。 |
| `close` | `() => void` | 关闭次要操作下拉菜单。 |
| `resize` | `() => void` | 重新测量并更新已打开菜单的定位。 |

## Types

```ts
import {
  SplitButton,
  type SplitButtonActionProps,
  type SplitButtonInstance,
  type SplitButtonProps,
} from '@maple-design/ui-react'
```

```ts
export type SplitButtonActionProps = ButtonProps
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。 组合控件的外观复用 `button`、`menu` 的公共变量；共享变量可能同时影响同一 DOM 子树中的其他控件。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
