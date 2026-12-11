## Icon API

Import `Icon` and `IconProvider` from `@maple-design/ui-react/icon`, and its stylesheet from `@maple-design/ui-react/icon/style`.

`Icon` renders a native `<span>` and forwards standard HTML and ARIA attributes. Name standalone informative artwork with `role="img"` and `aria-label` or `aria-labelledby`; hide decorative icons inside buttons with `aria-hidden="true"` and label the button instead.

### Icon Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | - | Kebab-case icon name (e.g. `"check-circle"`) resolved from the nearest `IconProvider`; `children` takes precedence when supplied, and unregistered names render an empty `<span>`. |
| `size` | `number \| string` | - | Icon size; numbers and numeric strings resolve to pixels, while other strings accept any CSS length. |
| `color` | `string` | - | Icon color inherited by SVGs using `currentColor`. |
| `rotate` | `number` | - | Static rotation angle in degrees. |
| `spin` | `boolean` | `false` | Enables continuous rotation (honors `prefers-reduced-motion`). |
| `transition` | `number \| string` | `0` | Transition duration in milliseconds (number or numeric string) when switching named glyphs. |
| `animationClass` | `string` | - | Custom transition class replacing the default glyph-change animation class. |

### Icon Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom SVG or graphic node taking precedence over `name`. |

### Icon Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | Fired on clicks targeting the `<span>` or its DOM descendants; controls portaled elsewhere retain their own click behavior. |

### Icon Ref

`ref` (`IconInstance`) forwards to the root native `HTMLSpanElement`.

### IconProvider Props and Render Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icons` | `Readonly<Record<string, ComponentType>>` | - | Scoped icon component registry for descendants (required); both `IconCheckCircle` and library alias `MIconCheckCircle` resolve `name="check-circle"`. |
| `children` | `ReactNode` | - | Descendant tree consuming the icon registry. |
