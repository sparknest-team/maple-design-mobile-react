# Divider

- [Divider appearance and orientation](../example/demos/DividerAppearance.en-US.tsx)
- [Divider content and layout](../example/demos/DividerContentFlow.en-US.tsx)

```tsx
import { useState } from "react";

export default function SectionDivider() {
  const [compact, setCompact] = useState(false);
  return <section>
    <label><input type="checkbox" checked={compact} onChange={event => setCompact(event.target.checked)} />Compact spacing</label>
    <MpDivider description="Delivery details" textAlign="start" type="dashed"
      inset={[12, 24]} spacing={compact ? 4 : 16} />
  </section>;
}
```

## Props

| Prop | Behavior |
| --- | --- |
| `orientation` | Horizontal by default. Set to `vertical` for a vertical separator. The root div exposes the resolved orientation to assistive technology. |
| `inset`, `spacing` | Inset shortens the line at its logical start and end. Spacing sets the outer margins across the line and defaults to `md`. Both accept a preset from `xs` to `xl`, a CSS length, or an array of one or two lengths. Numeric values use pixels. |
| `description`, `children`, `textAlign` | Children replace the description. Align text at `start`, `center` (default), or `end`. |
| `type` | `solid` (default), `dashed`, `dotted`, or `double`. |
| `thickness`, `hairline` | Thickness accepts finite values of at least 1px. Hairline takes precedence and halves the theme line width. |
| `color`, `opacity` | Set the line color and the opacity of the whole separator. Opacity ranges from 0 to 1. At zero the element retains its layout. |

The ref points to the root div. Native HTML and ARIA attributes pass through to that element.
