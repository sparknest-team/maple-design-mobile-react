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
| `mp-content-primary` … `mp-content-decorative` | `var(--mp-color-text-*)` |
| `mp-surface-muted` … `mp-fill-strong` | `var(--mp-color-fill-*)` |
| `mp-border-subtle` … `mp-border-strong` | `var(--mp-color-border-*)` |
| `mp-surface-default` / `mp-surface-page` / `mp-surface-raised` | background levels |

## Basic examples

### Basic usage

<demo src="../example/basic.en-US.tsx"></demo>
