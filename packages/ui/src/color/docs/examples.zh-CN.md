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
| `mp-text-1` … `mp-text-4` | `var(--mp-color-text-1)` … `var(--mp-color-text-4)` |
| `mp-fill-1` … `mp-fill-4` | `var(--mp-color-fill-*)` |
| `mp-color-border-1` … `mp-color-border-4` | `var(--mp-color-border-*)` |
| `mp-bg-0` / `mp-bg-1` / `mp-bg-2` | `bg-white` / `bg-1` / `bg-2` |

## 基础示例

### 基础用法

<demo src="../example/basic.zh-CN.tsx"></demo>
