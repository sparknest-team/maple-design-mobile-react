Maple foundation color scales are exposed as standard CSS color custom properties prefixed with `--mp-*`. This page documents raw 1–10 ramps only; semantic text, fill, border, and surface usage lives in [Color](/en-US/guide/style/color/) and [Design Tokens and CSS Variables](/en-US/guide/design-tokens/).

In dark mode, ramp steps invert automatically under `:root[maple-theme="dark"]` or `<ThemeProvider theme="dark">`.

### Import

Palette variables load automatically with component styles or the full stylesheet:

```ts
import "@maple-design/ui-react/style";
```

### Color scales (1–10)

Every palette variable holds a complete CSS color value (not bare RGB channels), so you can reference `var(--mp-primary-5)` directly in `color`, `background`, `border-color`, or native `color-mix()` expressions:

```css
.badge-accent {
  color: var(--mp-primary-6);
  background: color-mix(in srgb, var(--mp-primary-6) 14%, transparent);
}
```

```tsx
const hues = ["primary", "success", "warning", "danger", "info", "gray"] as const;
const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export function SwatchGrid() {
  return (
    <div>
      {hues.map((hue) => (
        <div key={hue} style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
          {steps.map((step) => (
            <div key={step} style={{ height: 48, background: `var(--mp-${hue}-${step})` }}>
              {step}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
```
