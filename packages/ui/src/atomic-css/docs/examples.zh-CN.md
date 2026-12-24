Maple 提供固定语义工具类 `mp-*`（`@maple-design/ui-react/utilities/style`）以及带 `mp-` 前缀的 UnoCSS / Tailwind CSS 原子化 preset。两套引擎使用相同类名（如 `mp-flex`、`mp-p-16`、`mp-text-md`、`mp-bg-primary`），项目中二选一启用。

间距与宽高数值直接对应像素（`1 = 1px`），例如 `mp-p-8` 为 8px、`mp-h-10` 为 10px；断点为 `sm` 768 / `md` 992 / `lg` 1200 / `xl` 1920。

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>
