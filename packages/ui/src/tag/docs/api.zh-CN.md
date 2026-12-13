## 标签 API

从 `@maple-design/ui-react/tag` 导入 `Tag`、`TagProps`、`TagInstance`，从 `@maple-design/ui-react/tag/style` 导入样式。

### 属性

`loading` 开启期间会阻止 `checkable` 切换交互，并暂时移除关闭控件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 标签尺寸档位。 |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 语义状态配色。 |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` | 标签表面外观变体（`default` 实心填充，`tonal` 柔和半透明底）。 |
| `color` | `TagColor \| string` | - | 内置调色板名称（如 `'blue'`、`'brand'` 等）或自定义 CSS 颜色值。 |
| `textColor` | `string` | - | 自定义标签文本颜色。 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 标签圆角形态。 |
| `nowrap` | `boolean` | `false` | 是否禁止文本换行并启用省略裁剪。 |
| `checkable` | `boolean` | `false` | 是否启用可勾选切换交互（赋予 `role="checkbox"`）。 |
| `value` | `boolean` | `undefined` | `checkable` 模式下的受控选中状态。 |
| `defaultValue` | `boolean` | `true` | `checkable` 模式下的非受控初始选中状态。 |
| `closable` | `boolean` | `false` | 是否显示独立的尾部关闭控件。 |
| `closeButtonAriaLabel` | `string` | - | 关闭控件的无障碍标签名称。 |
| `show` | `boolean` | `undefined` | 受控控制标签是否可见。 |
| `defaultShow` | `boolean` | `true` | 非受控初始可见状态。 |
| `loading` | `boolean` | `false` | 是否处于等待加载状态（禁用勾选并隐藏关闭控件）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 标签主体文本或内容。 |
| `icon` | `ReactNode` | 标签前置图标节点。 |
| `closeIcon` | `ReactNode` | 自定义关闭控件内部的图标节点。 |

### 事件回调

勾选状态变化时，依次触发 `onValueChange`、`onChange` 和 `onCheck`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean) => void` | `checkable` 选中状态请求更新时首先触发。 |
| `onChange` | `(checked: boolean) => void` | `checkable` 选中状态更新通知，在 `onValueChange` 之后触发。 |
| `onCheck` | `(checked: boolean, event: MouseEvent<HTMLSpanElement>) => void` | `checkable` 激活切换后最后触发，同时携带触发事件。 |
| `onShowChange` | `(visible: boolean) => void` | 点击关闭控件时请求将可见状态设为 `false`。 |
| `onClose` | `(event: MouseEvent<HTMLSpanElement>) => void` | 点击关闭控件时触发，携带点击事件。 |

### 实例引用

通过 `ref`（类型 `TagInstance`）获取标签根元素 `HTMLSpanElement`。
