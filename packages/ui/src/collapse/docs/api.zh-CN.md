## 折叠面板 API

从 `@maple-design/ui-react/collapse` 导入 `Collapse` 与 `CollapseItem`（或使用 `Collapse.Item`），从 `@maple-design/ui-react/collapse/style` 导入样式。

### Collapse 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `(string \| number)[]` | - | 受控展开面板的 `name` 数组。 |
| `defaultValue` | `(string \| number)[]` | `[]` | 非受控初始展开面板的 `name` 数组。 |
| `accordion` | `boolean` | `false` | 是否开启手风琴模式（最多同时展开一项）。 |
| `showExpandIcon` | `boolean` | `true` | 是否显示面板展开箭头图标（子项可单独覆盖）。 |
| `expandIconPosition` | `"left" \| "right"` | `"left"` | 展开图标相对于标题的位置。 |
| `bordered` | `boolean` | `true` | 是否渲染外边框。 |
| `divider` | `boolean` | `true` | 是否渲染面板项之间的分隔线。 |
| `offset` | `boolean` | `false` | 展开项与其他项之间是否留出间距偏移。 |
| `destroyOnHide` | `boolean` | `false` | 收起过渡动画结束后是否卸载面板内容（子项可单独设置）。 |

### Collapse 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | 自定义全局展开图标渲染函数；若子项同时提供了 `expandIcon`，以子项为准。 |
| `children` | `ReactNode` | `Collapse.Item` 子面板列表。 |

### Collapse 事件回调

每次展开项变更时，先触发 `onValueChange` 报告提议的新展开列表，随后触发 `onChange` 报告同一提议及触发事件。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(names: (string \| number)[]) => void` | 展开面板列表变化时触发。 |
| `onChange` | `(names: (string \| number)[], event: Event) => void` | 展开面板列表变化时触发，同时传入触发事件。 |

### Collapse 实例方法

通过 `ref` 获取 `CollapseInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| "inverse"; skipDisabled?: boolean }) => void` | 按当前生效配置批量展开（`true`）、收起（`false`）或反选（`"inverse"`）所有已注册面板；`skipDisabled` 为 `true` 时保留禁用项当前展开状态。在 `accordion` 手风琴模式下不执行任何操作。 |

### Collapse.Item 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string \| number` | - | 面板项唯一标识符（必填）。 |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 将标题包装为对应级别的语义标题（`<h1>`–`<h6>`）。 |
| `region` | `boolean` | `true` | 是否将展开内容容器声明为带有关联名称的无障碍 `region` 地标。 |
| `disabled` | `boolean` | `false` | 是否禁用当前面板项的标题切换交互。 |
| `showExpandIcon` | `boolean` | `true` | 是否显示当前项的展开图标。 |
| `destroyOnHide` | `boolean` | `false` | 当前面板项在收起过渡完成后是否卸载内容。 |

### Collapse.Item 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 面板头部主标题内容。 |
| `extra` | `ReactNode` | 面板头部尾侧独立于标题折叠切换之外的附加操作区内容。 |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: "left" \| "right" }) => ReactNode` | 当前面板项专属的展开图标渲染函数，优先级高于外层 `Collapse` 的 `expandIcon`。 |
| `children` | `ReactNode` | 面板展开时呈现的主体内容。 |

### Collapse.Item 实例引用

`ref`（类型 `CollapseItemInstance`）指向当前折叠项根部原生 `HTMLDivElement`。
