# Col

Set a column’s width, logical offset and visual order inside a Row.

```tsx
import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <MpCheckbox checked={plain} onValueChange={next => setPlain(next === true)}>
        Use plain layout
      </MpCheckbox>
      <MpRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <MpCol span={24} md={8}>
          <label>Recipient<MpInput editMode="direct" /></label>
        </MpCol>
        <MpCol span={24} md={16}>
          <label>Delivery notes<MpInput editMode="direct" /></label>
        </MpCol>
      </MpRow>
    </section>
  );
}
```

| Prop | Behavior |
| --- | --- |
| `span` | An integer from 0 to 24. Defaults to 24. Zero hides the column. |
| `offset` | An integer from 0 to 24. Adds space on the inline start side, following the writing direction. |
| `order` | A signed integer controlling visual order. |
| `xs, sm, md, lg, xl, xxl` | A span number or an object with optional span, offset and order. Values apply at the named breakpoint and above until overridden. |
| `flex` | A nonnegative number sets the grow factor. Lengths such as 100px set a fixed basis. Also accepts CSS flex strings. Offsets, order and responsive visibility remain active. |

Breakpoint minimum widths in pixels

| xs | sm | md | lg | xl | xxl |
| --- | --- | --- | --- | --- | --- |
| 0 | 576 | 768 | 992 | 1200 | 1600 |

Both the package root and the component entry export `Col`, `_ColComponent` and `colProps`. Use `Col.setPropsDefaults` to configure defaults. The ref points to the rendered div.

Exported types include `ColProps`, `ColBreakpoint`, `ColSizeDescriptor`, `ColFlex`, `ColInstance`.
