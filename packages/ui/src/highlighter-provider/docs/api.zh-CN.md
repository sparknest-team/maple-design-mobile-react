## API

通过 `@maple-design/ui-react/highlighter-provider` 导入 `HighlighterProvider`、`HighlighterProviderProps` 和 `HighlighterProviderInstance`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `highlighter` | `{ codeToHtml: (code: string, options: { lang: string; theme: string }) => string \| Promise<string> }` | - | 为后代 `Code` 组件注入代码高亮器实例，`codeToHtml` 支持同步返回 HTML 字符串或返回 Promise。 |
| `theme` | `string` | - | 后代 `Code` 组件默认使用的主题名称；`Code` 自身显式传入的 `theme` 优先级更高。 |
| `tag` | `string` | `"div"` | Provider 容器渲染的根 HTML 元素标签名。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 共享该高亮器上下文的子组件树。 |

### 实例引用

`ref`（类型 `HighlighterProviderInstance`）指向 Provider 根部原生 `HTMLElement`。
