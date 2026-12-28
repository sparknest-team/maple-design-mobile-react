语义色工具类统一使用前缀 `mp-`，对应 CSS 变量 `--mp-*`。

引入：

```ts
import "@maple-design/ui-react/utilities/style";
```

| 类名 | 变量 |
| --- | --- |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` |
| `mp-*-hover` / `mp-*-pressed` / `mp-*-disabled` | 5 / 7 / 3 号 |
| `mp-bg-primary` 等 | `var(--mp-{hue}-1)` |
| `mp-content-primary` … `mp-content-decorative` | `var(--mp-sys-color-content-primary)` … `var(--mp-sys-color-content-decorative)` |
| `mp-surface-muted` … `mp-fill-strong` | `var(--mp-color-fill-*)` |
| `mp-border-subtle` … `mp-border-strong` | `var(--mp-color-border-*)` |
| `mp-surface-default` / `mp-surface-page` / `mp-surface-raised` | `bg-white` / `bg-1` / `bg-2` |

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>
