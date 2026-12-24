# Order quantity

Use `onValueChange(value)` to update a controlled number. With `modelEvent="input"`, valid numeric input can update the value while typing. The default waits for a commit. A popup draft publishes its value after confirmation. The value callback runs before `onChange(value, event)`.

The field parses input method text when composition ends. If editing becomes read-only or disabled during composition, it discards the unfinished text and ignores subsequent events from that composition.

Enter a quantity and press Enter to commit. Hold either step button to repeat. Clearing the field sets the quantity to null.


The editor keeps a separate draft. Confirm to update the saved quantity, or cancel to keep its previous value. Canceling also stops a held step button and discards queued input. If a controlled editor stays open, you can continue editing.

Use `instanceRef` to open a closed editor and select its text. The ordinary `ref` points to the mounted native input.

```tsx
import { useRef, useState } from "react";
import { type InputNumberHandle, type InputNumberValue } from "@maple-design/ui-react/input-number";

export default function OrderQuantity() {
  const editor = useRef<InputNumberHandle>(null);
  const [quantity, setQuantity] = useState<InputNumberValue>(2);
  return (
    <>
    <MpInputNumber name="quantity" required inputMode="numeric" aria-label="Order quantity" mode="button" min={0} max={20}
      value={quantity} onValueChange={setQuantity} clearable emptyValue={null}
      renderClearIcon={({ clear }) => (
        <MpButton htmlType="button" aria-label="Clear quantity" onMouseDown={event => event.preventDefault()} onClick={clear}>
          <span aria-hidden="true">×</span>
        </MpButton>
      )} />
    <MpButton onClick={() => editor.current?.select()}>Select saved quantity</MpButton>
    <MpInputNumber name="editedQuantity" inputMode="numeric" instanceRef={editor} aria-label="Edit order quantity" editMode="popup" mode="input"
      min={0} max={20} value={quantity} onValueChange={setQuantity} />
    <MpInputNumber readPretty value={quantity}
      renderRead={(_,text) => <output>Saved quantity: {text || "Empty"}</output>} />
    </>
  );
}
```

The default `mode="embed"` places up and down arrows inside the field. Use `mode="button"` for separate minus and plus buttons, or `mode="input"` to hide them. By default, pressing Enter or leaving the field commits a typed value. Set `modelEvent="input"` to call `onChange` as the user types a valid number.

Holding a step button starts repeating after 800 ms, with one step every 150 ms. Pressing an arrow key or switching to the other step button ends the previous repeat. Set `press={false}` to turn off repetition.

Use `parser` to strip units or separators and `formatter` to format the displayed text. For example, `parser={text => text.replace(/,/g, "")}` accepts pasted numbers with thousands separators. Changing the contents of `emptyValues` while `beforeCommit` is pending cancels that submission and displays the current value again.

Use `InputNumberEmits` for callbacks such as `onInput` and `onStep`. Use `InputNumberSlots` for content such as the increment and decrement icons. The `instanceRef` handle has type `InputNumberExpose`; its `inputRef` points to the native input while mounted.

Compare accepted edits and fixed controlled values in the [controlled events example](../example/demos/ControlledEvents.en-US.tsx).

The [numeric boundaries example](../example/demos/NumberBoundaries.en-US.tsx) covers a small step, a negative maximum, precision at the boundary, and currency formatting.

When a direct edit throws or rejects in `beforeCommit`, the input restores its saved value and passes the error to `onCommitError`. In `editMode="popup"`, the panel displays the error and keeps the draft. Confirm again to retry with the same value.

With deferred editing and `clearable`, the panel’s Clear action replaces the draft with `emptyValue` (or `defaultValue` when omitted). Confirm to publish the draft or cancel to keep the saved value.

[API reference](api.en-US.md)
