## API

Import `Col` from `@maple-design/ui-react/col` and its stylesheet from `@maple-design/ui-react/col/style`.

### Col Props

Columns inside a `Row` automatically receive horizontal padding matching the row's active `gutter` settings. Each responsive breakpoint prop accepts either a numeric column span or a `{ span, offset, order }` descriptor applied via CSS media rules.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `span` | Number of columns occupied on a 24-column grid; `0` hides the column. | `number` | `24` |
| `offset` | Number of columns offset from the logical start edge. | `number` | - |
| `order` | Visual CSS flex `order` of the column. | `number` | - |
| `flex` | Flex sizing: a number sets the flex grow ratio, while a string accepts a CSS length or `flex` shorthand. | `number \| string \| "initial" \| "auto" \| "none"` | - |
| `xs` | Responsive grid configuration for `< 576px`. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `sm` | Responsive grid configuration for `>= 576px`. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `md` | Responsive grid configuration for `>= 768px`. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `lg` | Responsive grid configuration for `>= 992px`. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xl` | Responsive grid configuration for `>= 1200px`. | `number \| { span?: number; offset?: number; order?: number }` | - |
| `xxl` | Responsive grid configuration for `>= 1600px`. | `number \| { span?: number; offset?: number; order?: number }` | - |

### Col Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the grid column. |

### Col Methods

`ref` (`ColInstance`) forwards to the column's root native `HTMLDivElement`.

## Types

```ts
import {
  Col,
  type ColBreakpoint,
  type ColFlex,
  type ColInstance,
  type ColProps,
  type ColSizeDescriptor,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
