## 页头 API

从 `@maple-design/ui-react/page-header` 导入 `PageHeader`，从 `@maple-design/ui-react/page-header/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showBack` | `boolean` | `false` | 是否显示前置原生返回按钮。 |
| `backButtonAriaLabel` | `string` | - | 返回按钮的无障碍名称；未设置时使用当前语言包的返回文案。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页头主标题内容；页面需要文档标题语义时，可传入对应层级的标题元素（如 `<h1>`）。 |
| `subtitle` | `ReactNode` | 主标题旁的副标题内容。 |
| `avatar` | `ReactNode` | 标题前方的头像或标识节点。 |
| `extra` | `ReactNode` | 标题行右侧附加操作区内容。 |
| `back` | `ReactNode` | 自定义返回按钮内部的图标内容（仅在 `showBack` 开启时渲染）。 |
| `header` | `ReactNode` | 标题行上方的顶部内容区，可放置面包屑等导航。 |
| `children` | `ReactNode` | 标题行下方的正文说明内容。 |
| `footer` | `ReactNode` | 页头底部操作或标签栏区域内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onBack` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击返回按钮时触发，接收触发事件，具体导航目标由调用方决定。 |

### 实例引用

通过 `ref`（类型 `PageHeaderInstance`）获取页头外层包装元素 `HTMLDivElement`。
