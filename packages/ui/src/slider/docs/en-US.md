# Price range

Use the arrow keys to adjust either price by ¥5. Home and End move to the nearest allowed limit.

```tsx
import { useId, useState } from "react";
import { type SliderModelValue } from "@maple-design/ui-react/slider";

export default function PriceRange() {
  const [price, setPrice] = useState<SliderModelValue>([20, 60]);
  const sliderId = useId();
  const helpId = useId();
  const [minimum, maximum] = Array.isArray(price) ? price : [];
  const invalid = minimum !== undefined && maximum !== undefined && maximum - minimum < 10;
  return (
    <MpFormItem label="Price range" htmlFor={sliderId}>
      <MpSlider id={sliderId} range showInput value={price} onValueChange={setPrice} min={0} max={100} step={5}
        status={invalid ? "danger" : undefined} aria-describedby={helpId} ariaLabel={["Minimum price", "Maximum price"]} showTooltip="always"
        formatTooltip={amount => `¥${amount}`} />
      <p id={helpId}>{invalid ? "Choose prices at least ¥10 apart." : "Drag a handle or enter a price in steps of ¥5."}</p>
    </MpFormItem>
  );
}
```

With `editMode="popup"`, `ref.current?.focus(1)` requests the range editor and focuses the upper thumb. Use `focus(0)` for the lower thumb. A controlled editor opens when the owner accepts `onOpenChange(true)`. Call `blur()` to move focus out of the active control while keeping the editor open.

[Vertical slider and range](../example/demos/SliderVerticalDemo.en-US.tsx) · [Dragging and interruption](../example/demos/InteractionSession.en-US.tsx)

Use `SliderEmits` to type the `onStart`, `onChange` and `onEnd` callbacks. Use `SliderSlots` for a custom handle (`renderButton`) or read view (`renderRead`).

## Treat zero as an unfilled score

Set `emptyValues={[0]}` on a required control to have Form.Item treat zero as unfilled. The slider and rating can still emit zero.

[View the complete example](../example/demos/InteractionStates.en-US.tsx)

[API reference](api.en-US.md)
