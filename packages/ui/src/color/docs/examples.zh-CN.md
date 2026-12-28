内置语义颜色工具类统一带 `mp-` 前缀，与 `--mp-sys-color-*` 语义变量一一对应。全量引入 `@maple-design/ui-react/style` 时已包含；按需引入项目可在入口导入一次（已自带 `--mp-*` 主题变量）：

```ts
import "@maple-design/ui-react/utilities/style";
```

| 类名 | 对应 CSS 变量 |
| --- | --- |
| `mp-content-primary` … `mp-content-decorative`、`mp-content-disabled` | `var(--mp-sys-color-content-primary)` … `var(--mp-sys-color-content-disabled)` |
| `mp-content-on-dark` / `mp-content-on-bright` | `var(--mp-sys-color-content-on-dark)` / `var(--mp-sys-color-content-on-bright)` |
| `mp-surface-page` / `mp-surface-default` / `mp-surface-raised` / `mp-surface-elevated` / `mp-surface-overlay` / `mp-surface-muted` / `mp-surface-disabled` | `var(--mp-sys-color-surface-*)` |
| `mp-fill-subtle` / `mp-fill-default` / `mp-fill-strong` | `var(--mp-sys-color-fill-*)` |
| `mp-border-subtle` / `mp-border-default` / `mp-border-emphasis` / `mp-border-strong` | `var(--mp-sys-color-border-*)` |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)`（含 `-hover` / `-pressed` / `-disabled`） |

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>
