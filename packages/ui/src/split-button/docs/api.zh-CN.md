## 分裂按钮 API

从 `@maple-design/ui-react/split-button` 导入 `SplitButton`、`SplitButtonProps`、`SplitButtonInstance`，从 `@maple-design/ui-react/split-button/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | 同时禁用主操作按钮与菜单触发按钮。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 按钮组整体尺寸。 |
| `variant` | `ButtonGroupProps['variant']` | `'outline'` | 按钮组视觉外观变体。 |
| `shape` | `ButtonGroupProps['shape']` | `'default'` | 分裂按钮组圆角形态。 |
| `status` | `ButtonGroupProps['status']` | - | 按钮组语义状态色。 |
| `color` | `string` | - | 自定义按钮背景/主题色。 |
| `textColor` | `string` | - | 自定义按钮文字颜色。 |
| `elevation` | `boolean \| number` | - | 按钮组阴影层级。 |
| `buttonProps` | `ButtonProps` | - | 独立透传给左侧主操作按钮的 `Button` 属性。 |
| `triggerButtonProps` | `ButtonProps` | - | 独立透传给右侧下拉触发按钮的 `Button` 属性（可通过 `aria-label` 自定义触发按钮无障碍名称）。 |
| `open` | `boolean` | `undefined` | 受控控制下拉菜单显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始菜单显隐状态。 |
| `trigger` | `MenuProps['trigger']` | `'click'` | 展开下拉菜单的触发事件。 |
| `hideOnSelect` | `boolean` | `true` | 选中次要菜单操作后是否自动收起菜单。 |
| `placement` | `MenuProps['placement']` | `'bottom'` | 下拉菜单弹出方位。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 下拉菜单挂载容器。 |
| `popupMaxHeight` | `boolean \| number` | `true` | 下拉菜单面板最大高度限制。 |
| `popupClass` | `MenuProps['popupClass']` | - | 下拉菜单弹层附加类名。 |
| `offsetX` | `number \| string` | `0` | 菜单水平方向定位偏移量。 |
| `offsetY` | `number \| string` | `0` | 菜单垂直方向定位偏移量。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 左侧主操作按钮显示的标签内容。 |
| `content` | `ReactNode` | 下拉菜单面板内容，通常放置 `MenuOption` 声明次要操作列表。 |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | 右侧下拉触发按钮图标节点，或根据菜单当前打开状态 `open` 返回图标的渲染函数。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<ButtonInstance>) => void` | 点击左侧主操作按钮时触发。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | 在下拉菜单中选中次要操作项时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉菜单请求打开或关闭时触发。 |

### 实例方法

通过 `ref` 获取 `SplitButtonInstance`。保存的 `open()` 调用会检查菜单触发按钮当前最新的禁用状态。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 打开次要操作下拉菜单（触发按钮未禁用时生效）。 |
| `close` | `() => void` | 关闭次要操作下拉菜单。 |
| `resize` | `() => void` | 重新测量并更新已打开菜单的定位。 |
