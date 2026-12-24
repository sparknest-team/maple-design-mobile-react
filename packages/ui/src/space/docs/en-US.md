# Space

- [Alignment and gaps](../example/demos/SpaceLayout.en-US.tsx)

Group related controls with consistent spacing. Use a stable key for each item when reordering editable children.

```tsx
import { useState } from "react";

export default function DeliverySteps() {
  const [steps, setSteps] = useState(['Prepare', 'Inspect', 'Dispatch']);
  return <section>
    <MpButton htmlType="button" onClick={() => setSteps(previous => [...previous].reverse())}>Reverse order</MpButton>
    <MpSpace wrap size={[8, 16]} split={<span aria-hidden="true">·</span>}>
      {steps.map(step => <label key={step}>{step}<MpInput editMode="direct" style={{ width: 96 }} /></label>)}
    </MpSpace>
  </section>;
}
```

| Prop | Behavior |
| --- | --- |
| `size` | Defaults to md. Use xs through xl, a nonnegative pixel count, a CSS length, or a pair in row-gap, column-gap order. |
| `direction`, `align`, `justify` | Row by default. Cross-axis alignment defaults to center in rows and stretch in columns. Main-axis alignment defaults to flex-start. |
| `block`, `wrap` | Fills the available width by default. Set block to false for inline layout. Enable wrap to let groups flow onto another line. |
| `split` | A React node between consecutive items. When wrapping, the separator stays with its preceding item. Empty fragments and whitespace produce no separator. |
