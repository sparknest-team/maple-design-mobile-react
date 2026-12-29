Semantic color utility classes carry the `mp-` prefix (desktop Cedar uses `c-*`) and map directly to `--mp-*` and `--mp-sys-color-*` tokens. For raw 1–10 color scales, see [Palette](/en-US/guide/style/palette/).

### Import

```ts
import "@maple-design/ui-react/utilities/style";
```

### Class-to-token reference

| Class | Token mapping | Intended use |
| --- | --- | --- |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` | Functional status and brand text colors |
| `mp-*-hover` / `mp-*-pressed` / `mp-*-disabled` | `var(--mp-{hue}-5 / 7 / 3)` | Hover, active press, and disabled steps |
| `mp-bg-primary` / `mp-bg-success` / `mp-bg-warning` / `mp-bg-danger` / `mp-bg-info` | `var(--mp-{hue}-1)` | Soft tinted status backgrounds |
| `mp-content-primary` … `mp-content-decorative` / `mp-content-disabled` | `var(--mp-sys-color-content-*)` | Primary, secondary, tertiary, decorative, and disabled foregrounds |
| `mp-surface-muted` / `mp-fill-subtle` / `mp-fill-default` / `mp-fill-strong` | `var(--mp-sys-color-surface-muted)` / `var(--mp-sys-color-fill-*)` | Muted containers and three-step neutral fills |
| `mp-border-subtle` / `mp-border-default` / `mp-border-emphasis` / `mp-border-strong` | `var(--mp-sys-color-border-*)` | Four semantic border color tiers (pair with border width/style) |
| `mp-surface-page` / `mp-surface-default` / `mp-surface-raised` / `mp-surface-elevated` / `mp-surface-overlay` | `var(--mp-sys-color-surface-*)` | Page canvas, card surfaces, and elevated floating tiers |
