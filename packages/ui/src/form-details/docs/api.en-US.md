## API

Import `FormDetails`, `FormDetailsProps`, and `FormDetailsInstance` from `@maple-design/ui-react/form-details`. Load `@maple-design/ui-react/form-details/style` for styles.

Content leaving the page is hidden from assistive technology immediately, and interactive helper content becomes `inert` during its exit transition. Once all messages are cleared and finish exiting, the root DOM element unmounts.

### FormDetails Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `errorMessage` | Validation error text announced with ARIA `alert` semantics. | `string` | `""` |

### FormDetails Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `extraMessage` | `ReactNode` | Supplemental helper text or node (`children` takes precedence when supplied). |
| `children` | `ReactNode` | Custom supplemental helper content taking precedence over `extraMessage`. |

### FormDetails Methods

`ref` (`FormDetailsInstance`) points to the root native `HTMLDivElement` while mounted, becoming `null` once empty content finishes exiting.

## Types

```ts
import {
  FormDetails,
  type FormDetailsInstance,
  type FormDetailsProps,
} from '@maple-design/ui-react'
```

```ts
export type FormDetailsInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-form-details-error-message-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-form-details-extra-message-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-form-details-font-size` | `12px` | `font-size` |
| `--mp-form-details-margin-top` | `6px` | `margin-top` |
| `--mp-form-details-message-margin-right` | `4px` | `margin-inline-end` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-form-details-error-message-color: var(--mp-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
