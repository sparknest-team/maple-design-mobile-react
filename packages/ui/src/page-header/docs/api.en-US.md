## PageHeader API

Import `PageHeader` from `@maple-design/ui-react/page-header` and its stylesheet from `@maple-design/ui-react/page-header/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showBack` | `boolean` | `false` | Shows a native leading back button. |
| `backButtonAriaLabel` | `string` | - | Accessible name for the back button; falls back to the localized "Back" label when omitted. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Main heading content; pass an explicit heading element (such as `<h1>`) when the page requires a document heading. |
| `subtitle` | `ReactNode` | Secondary subtitle content next to the title. |
| `avatar` | `ReactNode` | Leading avatar or emblem rendered before the title. |
| `extra` | `ReactNode` | Trailing action area on the heading row. |
| `back` | `ReactNode` | Custom icon rendered inside the back button when `showBack` is enabled. |
| `header` | `ReactNode` | Top row rendered above the heading, such as breadcrumb navigation. |
| `children` | `ReactNode` | Supporting body content rendered below the heading row. |
| `footer` | `ReactNode` | Bottom row for actions or tabs below the body content. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onBack` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired with the activation event when the back button is clicked, letting the caller decide where to navigate. |

### Ref

`ref` (typed as `PageHeaderInstance`) points to the outer page-header wrapper `HTMLDivElement`.
