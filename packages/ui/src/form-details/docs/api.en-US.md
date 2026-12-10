## API

Import `FormDetails`, `FormDetailsProps`, and `FormDetailsInstance` from `@maple-design/ui-react/form-details`. Load `@maple-design/ui-react/form-details/style` for styles.

Content leaving the page is hidden from assistive technology immediately, and interactive helper content becomes `inert` during its exit transition. Once all messages are cleared and finish exiting, the root DOM element unmounts.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `errorMessage` | `string` | `""` | Validation error text announced with ARIA `alert` semantics. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `extraMessage` | `ReactNode` | Supplemental helper text or node (`children` takes precedence when supplied). |
| `children` | `ReactNode` | Custom supplemental helper content taking precedence over `extraMessage`. |

### Ref

`ref` (`FormDetailsInstance`) points to the root native `HTMLDivElement` while mounted, becoming `null` once empty content finishes exiting.
