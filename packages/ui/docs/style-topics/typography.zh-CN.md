桌面端 Cedar 提供完整的排版工具类包（对齐、字阶组合、字号、字族、字重、行高等，前缀 `c-`）。移动端 Maple **不重复打包**固定排版工具集：移动端字阶由组件与 `--mp-sys-font-size-*` / `--mp-font-size-*` 等变量统一驱动；需要原子化排版类时，可接入 [原子化 CSS](/zh-CN/guide/style/atomic-css/) 的 UnoCSS / Tailwind 预设（如 `mp-text-xs` … `mp-text-lg`、`mp-font-semibold`、`mp-truncate`）。

两端共用的语义文字颜色层级保留在固定 Utilities 包内：`mp-content-primary`、`mp-content-secondary`、`mp-content-tertiary`、`mp-content-decorative`、`mp-content-disabled`（对应 `--mp-sys-color-content-*`）。

### 字阶与字重变量参考

| 类别 | 变量名 | 默认值 |
| --- | --- | --- |
| 字族 | `--mp-sys-font-family` | `initial`（跟随宿主页面字体栈） |
| 字号 | `--mp-sys-font-size-xs / sm / md / lg / xl` | `12px / 13px / 14px / 16px / 18px` |
| 字重 | `--mp-sys-font-weight-regular / medium / semibold` | `400 / 500 / 600` |

### 相关章节

- [总览 Utilities](/zh-CN/guide/style/utilities/)
- [原子化 CSS](/zh-CN/guide/style/atomic-css/)
- [Design Token 与 CSS 变量](/zh-CN/guide/design-tokens/)
