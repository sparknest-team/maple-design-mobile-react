## SwipeCell API

从 `@maple-design/ui-react/swipe-cell` 导入 `SwipeCell` 及公开类型 `SwipeCellProps`、`SwipeCellSide`、`SwipeCellPosition`、`SwipeCellBeforeCloseArgs`、`SwipeCellInstance`。按需加载样式时导入 `@maple-design/ui-react/swipe-cell/style`。

### 属性

滑动手势由发起滑动的起始触点独占结算；其他无关触点释放或取消时，当前滑动继续保持活动状态。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string \| number` | `''` | 单元格业务标识，透传给 `onOpen`、`onClose` 与 `beforeClose` 守卫。 |
| `leftWidth` | `number \| string` | `'auto'` | 物理左侧操作区宽度（支持像素数字或数字字符串，`'auto'` 自动测量实际内容宽度）。 |
| `rightWidth` | `number \| string` | `'auto'` | 物理右侧操作区宽度（支持像素数字或数字字符串，`'auto'` 自动测量实际内容宽度）。 |
| `loading` | `boolean` | `false` | 加载期间暂停打开与关闭过渡操作。 |
| `disabled` | `boolean` | `false` | 是否禁用横向滑动手势。 |
| `stopPropagation` | `boolean` | `false` | 是否阻止已处理的横向触摸移动事件继续向上冒泡。 |
| `beforeClose` | `(args: SwipeCellBeforeCloseArgs) => boolean \| void \| Promise<boolean \| void>` | - | 关闭前拦截守卫，接收 `{ name, position, event }`；返回 `false` 或解析为 `false` 的 Promise 可拒绝关闭。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 单元格主内容区域。 |
| `left` | `ReactNode` | 物理左侧滑出操作区内容。 |
| `right` | `ReactNode` | 物理右侧滑出操作区内容。 |

### 事件回调

`SwipeCellSide` 为 `'left' | 'right'`；`SwipeCellPosition` 为 `'left' | 'right' | 'cell' | 'outside'`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(position: SwipeCellPosition) => void` | 点击主单元格（`'cell'`）或物理左右侧操作区时触发。 |
| `onOpen` | `(args: { name: string \| number; position: SwipeCellSide }) => void` | 左/右侧操作区完全展开后触发。 |
| `onClose` | `(args: { name: string \| number; position: SwipeCellPosition }) => void` | 关闭请求获守卫放行并收起后触发，携带单元格标识与触发关闭的位置。 |
| `onGuardError` | `(error: unknown, position: SwipeCellPosition) => void` | `beforeClose` 守卫抛出异常或 Promise 被拒绝时触发，报告原始错误与关闭位置。 |

### 实例方法

通过 `ref` 获取 `SwipeCellInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `(side: 'left' \| 'right') => void` | 以编程方式请求展开物理左侧或右侧操作区。 |
| `close` | `() => Promise<void>` | 经由同一个 `beforeClose` 守卫请求收起操作区。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-swipe-cell-background-color` | 滑动单元格主体背景颜色。 |
| `--mp-swipe-cell-transition` | 滑动展开与收起的过渡曲线与时长。 |
