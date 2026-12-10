## API

通过 `@maple-design/ui-react/code` 导入 `Code` 及相关类型。加载 `@maple-design/ui-react/code/style` 使用组件样式。

### 属性

当目标语法或主题尚未加载或不可用时，组件保持回退渲染纯文本源码。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `code` | `string` | `""` | 要展示的源代码文本。 |
| `language` | `string` | `""` | 语法高亮语言标识。 |
| `theme` | `string` | - | 语法高亮主题名称；省略时从最近的 `HighlighterProvider` 读取。 |
| `wordWrap` | `boolean` | `false` | 是否开启超长代码行自动折行。 |
| `trim` | `boolean` | `true` | 是否在渲染与高亮前自动去除源码首尾空白。 |

### 实例引用

`ref`（类型 `CodeInstance`）指向代码块根部原生 `HTMLDivElement`。

### 类型与导出

| 导出项 | 说明 |
| --- | --- |
| `CodeProps` | `Code` 组件属性接口类型。 |
| `CodeInstance` | 根 `HTMLDivElement` 引用类型。 |
| `codeProps` | 组件运行时默认属性定义对象。 |
