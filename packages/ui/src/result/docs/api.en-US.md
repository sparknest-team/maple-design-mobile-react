## Result API

Import `Result`, `ResultProps` and `ResultInstance` from `@maple-design/ui-react/result`. The stylesheet is `@maple-design/ui-react/result/style`. Built-in status graphics are decorative; supply an accessible name in custom `icon` content when needed.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` | Result status determining the built-in graphic and accent palette. |
| `imageSize` | `number \| string` | - | Built-in graphic size; numbers and integer strings use `px`, and CSS lengths are supported. |
| `animation` | `boolean` | `true` | Enables entrance animation on built-in graphics. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | Custom icon node or renderer receiving the normalized `{ size }`. |
| `title` | `ReactNode` | Primary result heading content. |
| `subtitle` | `ReactNode` | Secondary description content below the title. |
| `extra` | `ReactNode` | Action controls area. |
| `children` | `ReactNode` | Additional body details rendered below the header and actions. |

### Ref

`ref` (typed as `ResultInstance`) points to the root `HTMLDivElement`.
