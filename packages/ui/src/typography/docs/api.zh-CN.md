## 排版样式参考

从 `@maple-design/ui-react/style` 加载 Maple React 的排版和颜色样式。用原生 HTML 元素表达标题、段落或辅助文字语义，再配合内置工具类与 CSS 变量设置字号和颜色。

### 文本颜色工具类

每个文本颜色工具类读取主题对应的 `--mp-color-text-*` 变量：

| 类名 | 对应主题变量 | 用途 |
| --- | --- | --- |
| `mp-content-primary` | `--mp-sys-color-content-primary` | 主要正文与标题文字颜色。 |
| `mp-content-secondary` | `--mp-sys-color-content-secondary` | 次要正文与常规说明文字颜色。 |
| `mp-content-tertiary` | `--mp-sys-color-content-tertiary` | 辅助信息与次级提示文字颜色。 |
| `mp-content-decorative` | `--mp-sys-color-content-decorative` | 弱化占位或禁用态文字颜色。 |

### 字号 CSS 变量

通过 CSS `var()` 使用组件库预设字号阶梯：

| 变量 | 默认值 | 用途 |
| --- | --- | --- |
| `--mp-font-size-xs` | `10px` | 超小辅助标记与徽标字号。 |
| `--mp-font-size-sm` | `12px` | 辅助说明与次级标签字号。 |
| `--mp-font-size-md` | `14px` | 常规正文标准字号。 |
| `--mp-font-size-lg` | `16px` | 强调正文与小标题字号。 |
