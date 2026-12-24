Semantic color utilities use the `mp-` prefix and map to `--mp-*` CSS variables.

Import:

```ts
import "@maple-design/ui-react/utilities/style";
```

| Class | Variable |
| --- | --- |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` |
| `mp-*-hover` / `mp-*-pressed` / `mp-*-disabled` | scale 5 / 7 / 3 |
| `mp-bg-primary` etc. | `var(--mp-{hue}-1)` |
| `mp-text-1` … `mp-text-4` | `var(--mp-color-text-*)` |
| `mp-fill-1` … `mp-fill-4` | `var(--mp-color-fill-*)` |
| `mp-color-border-1` … `mp-color-border-4` | `var(--mp-color-border-*)` |
| `mp-bg-0` / `mp-bg-1` / `mp-bg-2` | background levels |

## Basic examples

### Basic usage

<demo src="../example/basic.en-US.tsx"></demo>
