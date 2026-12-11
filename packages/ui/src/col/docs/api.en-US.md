## Col API

Import `Col` from `@maple-design/ui-react/col` and its stylesheet from `@maple-design/ui-react/col/style`.

### Props

Columns inside a `Row` automatically receive horizontal padding matching the row's active `gutter` settings. Each responsive breakpoint prop accepts either a numeric column span or a `{ span, offset, order }` descriptor applied via CSS media rules.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `span` | `number` | `24` | Number of columns occupied on a 24-column grid; `0` hides the column. |
| `offset` | `number` | - | Number of columns offset from the logical start edge. |
| `order` | `number` | - | Visual CSS flex `order` of the column. |
| `flex` | `number \| string \| "initial" \| "auto" \| "none"` | - | Flex sizing: a number sets the flex grow ratio, while a string accepts a CSS length or `flex` shorthand. |
| `xs` | `number \| { span?: number; offset?: number; order?: number }` | - | Responsive grid configuration for `< 576px`. |
| `sm` | `number \| { span?: number; offset?: number; order?: number }` | - | Responsive grid configuration for `>= 576px`. |
| `md` | `number \| { span?: number; offset?: number; order?: number }` | - | Responsive grid configuration for `>= 768px`. |
| `lg` | `number \| { span?: number; offset?: number; order?: number }` | - | Responsive grid configuration for `>= 992px`. |
| `xl` | `number \| { span?: number; offset?: number; order?: number }` | - | Responsive grid configuration for `>= 1200px`. |
| `xxl` | `number \| { span?: number; offset?: number; order?: number }` | - | Responsive grid configuration for `>= 1600px`. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the grid column. |

### Ref

`ref` (`ColInstance`) forwards to the column's root native `HTMLDivElement`.
