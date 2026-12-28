Built-in semantic color utilities carry the `mp-` prefix and map 1:1 to `--mp-sys-color-*` tokens. Already included when importing `@maple-design/ui-react/style`; for on-demand setups, import once in your app entry (includes `--mp-*` theme variables automatically):

```ts
import "@maple-design/ui-react/utilities/style";
```

| Class | CSS Variable |
| --- | --- |
| `mp-content-primary` … `mp-content-decorative`, `mp-content-disabled` | `var(--mp-sys-color-content-primary)` … `var(--mp-sys-color-content-disabled)` |
| `mp-content-on-dark` / `mp-content-on-bright` | `var(--mp-sys-color-content-on-dark)` / `var(--mp-sys-color-content-on-bright)` |
| `mp-surface-page` / `mp-surface-default` / `mp-surface-raised` / `mp-surface-elevated` / `mp-surface-overlay` / `mp-surface-muted` / `mp-surface-disabled` | `var(--mp-sys-color-surface-*)` |
| `mp-fill-subtle` / `mp-fill-default` / `mp-fill-strong` | `var(--mp-sys-color-fill-*)` |
| `mp-border-subtle` / `mp-border-default` / `mp-border-emphasis` / `mp-border-strong` | `var(--mp-sys-color-border-*)` |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` (with `-hover` / `-pressed` / `-disabled`) |

## Basic examples

### Basic usage

<demo src="../example/basic.en-US.tsx"></demo>
