## 样式入口

在应用入口导入 `@maple-design/ui-react/style` 或 `@maple-design/ui-react/style.css`，即可使用全部组件样式、主题变量和内置工具类。如果只需要原子工具类及其基础设计变量，可单独导入 `@maple-design/ui-react/utilities/style` 或 `@maple-design/ui-react/utilities/style.css`。

### 颜色、表面与阴影工具类

使用 `ThemeProvider` 可为一块局部区域设置亮色、暗色或自定义样式变量，区域内的工具类会自动读取当地生效的变量值。阴影支持 `mp-elevation--0` 至 `mp-elevation--24` 共 25 档海拔层级。

| 工具类 | 说明 |
| --- | --- |
| `mp-content-primary` | 一级主要文本颜色工具类。 |
| `mp-content-secondary` | 二级次要文本颜色工具类。 |
| `mp-content-tertiary` | 三级辅助说明文本颜色工具类。 |
| `mp-content-decorative` | 四级占位或禁用级文本颜色工具类。 |
| `mp-surface-page` | 一级基础页面或容器表面背景工具类。 |
| `mp-surface-raised` | 二级分组或次级卡片表面背景工具类。 |
| `mp-elevation--0` | 无阴影（第 `0` 级）海拔样式，最高支持至 `mp-elevation--24`。 |

### 系统排版 CSS 变量

需要调整字号和字重时，可在应用自定义样式中使用以下系统排版变量：

| 变量 | 说明 |
| --- | --- |
| `--mp-sys-font-size-lg` | 大号系统字号变量。 |
| `--mp-sys-font-weight-semibold` | 半粗体系统字重变量。 |
