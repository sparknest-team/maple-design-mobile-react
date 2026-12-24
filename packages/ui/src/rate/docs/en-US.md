# Rate

```tsx
import { useId, useState } from "react";

export default function DeliveryRating() {
  const id = useId();
  const [score, setScore] = useState<number | null>(2.5);
  return <MpFormItem label="Delivery rating" htmlFor={id}>
    <MpRate id={id} allowHalf clearable value={score} onValueChange={setScore} />
  </MpFormItem>;
}
```

## Scoring

Use `value` and `onChange` for a controlled score, or `defaultValue` for the initial score. `allowHalf` changes the step to 0.5. The half nearest the reading start of each symbol selects its half score. Hover previews the score and calls `onHoverChange`. Leaving the control resets the preview to zero. The slider announces the committed score.

With keyboard focus, Up increases the score and Down decreases it. Left and Right follow the reading direction. Home selects zero and End selects the maximum. With `clearable`, clicking the current score again publishes `emptyValue` (zero by default). A read-only slider remains focusable.

`count` defaults to five and accepts positive numbers through 1000. Fractional counts round down to at least one. `grading` uses five faces. Supply a React component through `icon`, `halfIcon` or `emptyIcon` to change individual symbols. The `character` renderer receives a zero-based index, the symbol’s one-based value, and whether the symbol is fully selected.

In a right-to-left layout, click the right half of a star to select a half point. Press Left Arrow to increase the rating.

With `editMode="popup"`, calling `ref.current?.focus()` requests the editor and focuses the slider when it opens. If you control `open`, accept the request through `onOpenChange`. Call `blur()` to release focus while keeping the editor open.

[Custom rating symbols](../example/demos/RateAppearanceDemo.en-US.tsx) · [Rating count and clearing](../example/demos/RateCountAndClear.en-US.tsx)

Use `onValueChange` to update the controlled value. It receives the proposed value before `onChange`.

[API reference](api.en-US.md)
