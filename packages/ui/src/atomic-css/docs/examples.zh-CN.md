Maple 提供官方 UnoCSS / Tailwind CSS 预设（`@maple-design/preset-unocss-react` / `@maple-design/preset-tailwindcss-react`，前缀 `mp-`）以及内置语义工具类入口 `@maple-design/ui-react/utilities/style`（已自动包含 `--mp-*` 主题变量，全量 `@maple-design/ui-react/style` 亦已包含）。接入 UnoCSS 时，在 `uno.config.ts` 配置 `presetMaple()` 并在 `main.tsx` 同时引入主题变量入口与 `import 'virtual:uno.css'` 即可使用 `mp-flex`、`mp-p-16`、`mp-text-md`、`mp-bg-primary` 等完整原子类。

间距与宽高数值直接对应像素（`1 = 1px`），例如 `mp-p-8` 为 8px、`mp-h-10` 为 10px；断点为 `sm` 768 / `md` 992 / `lg` 1200 / `xl` 1920。

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>
