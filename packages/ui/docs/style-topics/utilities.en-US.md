Maple and Cedar share the same utility architecture: **class names always carry the library prefix** (`mp-` / `c-`), and CSS custom properties use `--mp-*` / `--c-*` to prevent collisions. No unprefixed aliases or legacy shims are emitted.

| Dimension | Maple (Mobile) | Cedar (Desktop) |
| --- | --- | --- |
| Class names | `mp-content-primary`, `mp-mt-16` | `c-content-primary`, `c-mt-16` |
| Distribution | Standalone Utilities entry + UnoCSS / Tailwind presets | Fixed Utilities + UnoCSS / Tailwind presets |
| Token prefix | `--mp-*` | `--c-*` |

### Import

```ts
import "@maple-design/ui-react/utilities/style";
```

This entry automatically bundles the required `--mp-*` theme CSS variables (also included in full `@maple-design/ui-react/style`).

### Sub-guides

| Page | Content |
| --- | --- |
| [Color](/en-US/guide/style/color/) | Functional status colors and text / fill / border / surface roles |
| [Common Patterns](/en-US/guide/style/atomic-usage/) | Daily Flex / spacing / size / overflow / radius / breakpoint cheat sheet |
| [Elevation](/en-US/guide/style/) | `mp-elevation--0` … `mp-elevation--24` dimensional shadow scale |
| [Typography](/en-US/guide/style/typography/) | Full utility bundle on Cedar; Maple uses tokens and atomic CSS presets |
| [Atomic CSS](/en-US/guide/style/atomic-css/) | `@maple-design/preset-unocss-react` and `@maple-design/preset-tailwindcss-react` setup |

For raw 1–10 color ramps, see [Palette](/en-US/guide/style/palette/).

## Corner Radius and Component Shape Boundaries

- **Custom layout containers**: Use atomic radius utilities (`mp-rounded-md`) or System radius tokens (`--mp-sys-radius-sm / md / lg / pill`).
- **Component defaults & brand skins**: Driven by theme presets (`Themes.default`, `Themes.firefly`) and public component radius tokens (`--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius`); see [Theme Customization](/en-US/themes/) and [Design Tokens and CSS Variables](/en-US/guide/design-tokens/).
- **Per-instance geometry**: Use the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than overriding component shells with utility classes; `variant` controls surface hierarchy only.
