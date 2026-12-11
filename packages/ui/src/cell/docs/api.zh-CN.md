## API

从 `@maple-design/ui-react/cell` 导入 `Cell` 及公开类型。按需加载样式时导入 `@maple-design/ui-react/cell/style`。

### 属性

根元素设置 `role="button"` 时由根元素直接接管激活交互，配合 `tabIndex={0}` 可使根元素支持键盘聚焦；否则开启 `clickable`（或省略 `clickable` 但开启 `ripple`）时由内部操作按钮承载聚焦与 `Enter` / 空格激活。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | - | 单元格纯文本标题；传入 `children` 时会被 `children` 替换，同时仍保留描述区域。 |
| `description` | `string` | - | 标题下方的纯文本辅助描述；传入 `descriptionContent` 时以 `descriptionContent` 为准。 |
| `icon` | `string` | - | 前置已注册图标名称；传入 `iconContent` 时以 `iconContent` 为准。 |
| `iconClass` | `string` | - | 图标包装容器类名。 |
| `titleClass` | `string` | - | 标题包装容器类名。 |
| `descriptionClass` | `string` | - | 描述包装容器类名。 |
| `extraClass` | `string` | - | 尾部附加区域包装容器类名。 |
| `border` | `boolean` | `false` | 是否显示底部分隔线。 |
| `borderOffset` | `number \| string` | - | 底部分隔线左右两侧内缩偏移；数字按像素处理，也支持 CSS 长度字符串。 |
| `clickable` | `boolean` | - | 是否启用可聚焦的主操作区；省略时若 `ripple` 为 `true` 也会自动开启主操作区。 |
| `ripple` | `boolean` | `false` | 是否启用点击水波纹反馈。 |
| `actionAriaLabel` | `string` | - | 内部操作按钮的可访问名称；省略时回退读取根元素的 `aria-label`。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义主体标题区内容，替换 `title` 并保留描述区域。 |
| `descriptionContent` | `ReactNode` | 自定义描述区 React 节点，优先级高于 `description`。 |
| `iconContent` | `ReactNode` | 自定义前置图标节点，优先级高于 `icon`。 |
| `extra` | `ReactNode` | 位于主操作区之外的尾部内容；若尾部内嵌控件需独立响应点击，请阻止其点击事件冒泡。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 单元格激活或点击时触发；`Enter` 和空格键可激活已聚焦的主操作区。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 在键盘激活逻辑之前执行；调用 `event.preventDefault()` 可取消当次按键触发的点击。 |

### 实例引用

`ref`（类型 `CellInstance`）指向单元格根部原生 `HTMLDivElement`。

### 类型定义

| 类型 | 说明 |
| --- | --- |
| `CellProps` | `Cell` 组件完整属性类型。 |
| `CellSlots` | `Cell` 自定义内容渲染属性集合类型。 |
| `CellEmits` | `Cell` 事件签名映射类型。 |
| `CellInstance` | 单元格根元素引用类型（`HTMLDivElement`）。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-cell-color` | 主内容文字颜色。 |
| `--mp-cell-font-size` | 主内容字号。 |
| `--mp-cell-padding` | 单元格内边距。 |
| `--mp-cell-min-height` | 单元格最小高度。 |
| `--mp-cell-description-color` | 描述文字颜色。 |
| `--mp-cell-description-font-size` | 描述文字字号。 |
| `--mp-cell-description-margin-top` | 描述区域顶部外边距。 |
| `--mp-cell-border-color` | 底部分隔线颜色。 |
| `--mp-cell-border-left` | 底部分隔线左侧偏移。 |
| `--mp-cell-border-right` | 底部分隔线右侧偏移。 |
| `--mp-cell-icon-right` | 前置图标与主内容之间的间距。 |
| `--mp-cell-extra-left` | 主内容与尾部区域之间的间距。 |
