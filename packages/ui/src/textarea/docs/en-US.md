# Delivery instructions

Use `onClickCapture` and `onClick` to observe clicks on the field, including its prefix and suffix. The clear button stops bubbling after the capture phase. Use the textarea ref for the native control and `event.target` for the clicked element. For a prefix or suffix rendered into an external portal, attach the click handler to the action inside the portal. Field callbacks only observe clicks within the field’s DOM.

In popup mode, the footer clear button restores the draft to `defaultValue`. Confirm saves it and Cancel discards it. Direct clear uses an empty string by default. Supply `emptyValue` to customize either result.

Use `onValueChange(value)` to update a controlled value. During direct editing it runs before `onChange`. In the popup editor the parent receives the value when the edit is accepted.

When a parent supplies `value` and later removes it or sets it to `undefined`, the field becomes editable with an empty value. This switch does not trigger `onChange`.

With `modelModifiers={{ trim: true }}`, `onChange` receives text with its leading and trailing whitespace removed. An uncontrolled field keeps the whitespace visible until commit. During IME composition, the field waits for the candidate to be confirmed before applying the length limit and trimming the value.

Import `textareaProps` from the package root or `/textarea`. Call `Textarea.setPropsDefaults({ rows: 4 })` at application startup to configure defaults. Explicit field props take precedence. Set a configured key to `undefined` to restore its original default.

Enter adds a line. In direct mode, leaving the field commits the edit. The native textarea ref supports focus, blur and select.

Set the native field name with `name` and wrapping mode with `wrap`. Pass event handlers directly to Textarea. The native field uses `autocomplete="off"`.

In popup mode, Clear updates the draft. Cancel restores the previous text the next time you open the editor. Confirm sends the configured `emptyValue` to `onChange`. To display a custom empty string sentinel as a blank field when reopening, include it in `emptyValues`.

```tsx
import { useState } from "react";

export default function DeliveryInstructions() {
  const [notes, setNotes] = useState<string | null>("");
  const [submitted, setSubmitted] = useState("");
  return (
    <MpForm model={{ deliveryNotes: notes }} onSubmit={() => setSubmitted(notes ?? "")}>
      <MpTextarea aria-label="Delivery instructions" placeholder="Enter a delivery time or access code" hint={false}
        name="deliveryNotes" wrap="soft"
        value={notes} onValueChange={setNotes} autoSize={{ minRows: 2, maxRows: 5 }}
        maxLength={120} showWordLimit clearable
        wordLength={text => Array.from(text).length}
        wordSlice={(text, limit) => Array.from(text).slice(0, limit).join("")}
        renderClearIcon={({ clear, buttonProps }) => (
          <MIconError
            role="button"
            tabIndex={0}
            aria-label="Clear delivery instructions"
            onMouseDown={event => buttonProps.onMouseDown?.(event as unknown as React.MouseEvent<HTMLButtonElement>)}
            onClick={event => clear(event as unknown as React.MouseEvent<HTMLButtonElement>)}
          />
        )} />
      <MpButton htmlType="submit">Submit delivery instructions</MpButton>
      <output aria-live="polite" style={{ whiteSpace: "pre-line" }}>{submitted}</output>
    </MpForm>
  );
}
```

## Parcel numbers

Enter one parcel number per line. The field keeps digits and line breaks. Type a letter in the middle of the second line, then a digit to continue at the same position.

```tsx
import { useState } from "react";

export default function ParcelNumbers() {
  const [numbers, setNumbers] = useState("1234\n5678");
  return <MpTextarea aria-label="Parcel numbers" value={numbers} rows={3}
    onChange={text => setNumbers((text ?? "").replace(/[^0-9\n]/g, ""))} />;
}
```

## Edit handover notes

Enter inserts a line. Select Confirm to save. Escape discards the draft.

```tsx
import { useRef, useState } from "react";
import { type TextareaHandle } from "@maple-design/ui-react/textarea";

export default function HandoverNotes() {
  const editor = useRef<TextareaHandle>(null);
  const [notes, setNotes] = useState<string | null>("Check shelves");
  return <>
    <p>Enter inserts a line. Clear restores the handover template. Confirm saves it and Escape keeps the previous note.</p>
    <MpButton onClick={() => editor.current?.select()}>Select handover notes</MpButton>
    <MpTextarea instanceRef={editor} aria-label="Handover notes" editMode="popup" value={notes} onChange={setNotes}
      clearable defaultValue="Check the handover list" maxLength={80} showWordLimit />
    <output aria-live="polite" style={{ whiteSpace: "pre-line" }}>{notes ?? "No handover notes"}</output>
  </>;
}
```

In direct edit mode, clicking Clear while choosing an IME candidate preserves the draft. After composition ends, clearing calls `onClear` before resolving an `emptyValue` function. If the function returns the current value, the field still calls `onChange` and skips `onCommit`.

Use `TextareaEmits` for callbacks and `TextareaSlots` for the prefix, suffix, clear icon, and reading view. A direct editor’s `ref` has type `TextareaExpose` and points to the native textarea.

In direct editing mode, clearing with `modelModifiers={{ trim: true }}` and a clear value of `" reset "` passes `"reset"` to `onValueChange` and the original `" reset "` to `onCommit`. Once the parent accepts the value, blurring the field does not commit it again.

[API reference](api.en-US.md)
