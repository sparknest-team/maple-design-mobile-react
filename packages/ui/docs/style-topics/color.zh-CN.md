## 主题颜色

在应用入口导入 `@maple-design/ui-react/style`。给页面文字使用 `mp-text-1`，辅助说明使用 `mp-text-2`。用 `mp-bg-1` 和 `mp-bg-2` 区分相邻表面。

`mp-color-border-2` 用于设置边框颜色。容器还需要有边框宽度和线型，颜色才会显示。示例用一条实线勾勒配送卡片。

工具类读取所在区域的颜色变量。用 `ThemeProvider` 在同一页面预览局部亮色和暗色效果。
