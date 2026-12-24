# Row

Arrange columns in a 24-column grid.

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
| `gutter` | Defaults to 16 px on both axes. A number or breakpoint map sets horizontal spacing only. A pair sets horizontal then vertical spacing. Distances are finite nonnegative pixel values. |
| `align` | Cross-axis alignment. Accepts start (default), center, end or stretch. |
| `justify` | Main-axis alignment. Accepts start (default), center, end, space-around or space-between. |
| `wrap` | Wraps columns by default. Set false to keep them on one line. |
| `div` | Renders this row and its columns as plain divs, preserving children and their input state. Nested rows control their own layout. |

Breakpoint minimum widths in pixels

| xs | sm | md | lg | xl | xxl |
| --- | --- | --- | --- | --- | --- |
| 0 | 576 | 768 | 992 | 1200 | 1600 |

Both the package root and the component entry export `Row`, `_RowComponent` and `rowProps`. Use `Row.setPropsDefaults` to configure defaults. The ref points to the rendered div.

Exported types include `RowProps`, `RowGutter`, `RowAlign`, `RowJustify`, `RowInstance`.
