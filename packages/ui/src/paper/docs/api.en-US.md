## Paper API

Import `Paper`, `PaperProps` and `PaperInstance` from `@maple-design/ui-react/paper`, and load its stylesheet from `@maple-design/ui-react/paper/style`. `Paper` renders a surface around its children and forwards remaining native `div` attributes.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bordered` | `boolean` | `false` | Adds a surface border independently of elevation shadow. |
| `elevation` | `boolean \| number` | `false` | Shadow level: `false` disables elevation, `true` selects level `2`, and numeric values round and clamp to `0–24`. |
| `width` | `number \| string` | - | Surface width; nonnegative numbers and numeric strings use `px`, and CSS lengths or expressions are accepted. Inline `style` can override it. |
| `height` | `number \| string` | - | Surface height; nonnegative numbers and numeric strings use `px`, and CSS lengths or expressions are accepted. Inline `style` can override it. |
| `radius` | `number \| string` | - | Corner radius; nonnegative numbers and numeric strings use `px`, and CSS lengths or expressions are accepted. Takes precedence over `round`. |
| `round` | `boolean` | `false` | Applies a `50%` border radius (circular when width and height match); explicit `radius` takes precedence. |
| `inline` | `boolean` | `false` | Switches the surface container to `inline-flex`. |
| `ripple` | `boolean` | `false` | Enables press ripple feedback without adding button semantics automatically. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Surface content; place a native `<button>` inside when keyboard activation is required. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives the React mouse event when the surface or its DOM descendants are clicked. |

### Ref

`ref` (typed as `PaperInstance`) points to the root `HTMLDivElement`.
