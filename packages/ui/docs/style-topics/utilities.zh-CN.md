Maple 与 Cedar 语义和结构保持一致，**类名必须带库前缀**（`mp-` / `c-`），CSS 变量分别为 `--mp-*` / `--c-*`，避免多端同构或微前端混用时撞名。不提供无前缀别名，不做隐式兼容垫片。

| 维度 | Maple（移动端） | Cedar（桌面端） |
| --- | --- | --- |
| 类名示例 | `mp-content-primary`、`mp-mt-16` | `c-content-primary`、`c-mt-16` |
| 发布形态 | 独立 Utilities 样式入口 + UnoCSS / Tailwind 预设 | 固定 Utilities + UnoCSS / Tailwind 预设 |
| 变量前缀 | `--mp-*` | `--c-*` |

### 引入

```ts
import "@maple-design/ui-react/utilities/style";
```

该入口已自动包含所需的 `--mp-*` 基础主题变量（若项目入口已引入全量 `@maple-design/ui-react/style` 亦已包含）。

### 分册

| 页面 | 内容 |
| --- | --- |
| [颜色 Color](/zh-CN/guide/style/color/) | 功能状态色、文字 / 填充 / 边框 / 表面语义层级类 |
| [常用写法](/zh-CN/guide/style/atomic-usage/) | Flex / 间距 / 尺寸 / 溢出 / 圆角 / 断点等日常原子类速查 |
| [海拔 Elevation](/zh-CN/guide/style/) | `mp-elevation--0` … `mp-elevation--24` 立体投影阶梯 |
| [字体排版 Typography](/zh-CN/guide/style/typography/) | Cedar 提供完整排版包；Maple 由组件与 `--mp-font-size-*` / 原子化预设承接 |
| [原子化 CSS](/zh-CN/guide/style/atomic-css/) | `@maple-design/preset-unocss-react` 与 `@maple-design/preset-tailwindcss-react` 安装配置 |

原始色阶变量见 [色板 Palette](/zh-CN/guide/style/palette/)（不进入默认语义工具类包）。

## 圆角与组件几何职责边界

- **自定义布局节点**：使用圆角原子类（如 `mp-rounded-md`）或 System 圆角变量（`--mp-sys-radius-sm / md / lg / pill`）。
- **组件默认圆角与品牌皮肤**：由主题预设（如 `Themes.default`、`Themes.firefly`）与组件公开圆角变量（`--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius`）统一驱动，详见 [主题定制](/zh-CN/themes/) 与 [Design Token 与 CSS 变量](/zh-CN/guide/design-tokens/)。
- **单实例几何覆写**：使用组件 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）表达双向局部几何形态，不要通过工具类强行覆盖组件外轮廓；`variant` 仅负责视觉填充与描边层级。
