# Input

[React API reference](./api.en-US.md)

[Examples by section](./examples.en-US.md)

- [Asynchronous commit approval](../example/commit-approval.en-US.tsx)
- [Native input attributes](../example/native-attributes.en-US.tsx)
- [Custom clear icon](../example/custom-clear-icon.en-US.tsx)

`emptyValues` defines which model values are empty and overrides the Form.Item and Form settings. Required validation uses this list for direct input and popup confirmation. `emptyValue` picks the model value written on clear. [Required input and custom empty values](../example/required-empty.en-US.tsx)

[Async validation feedback](../example/form-feedback.en-US.tsx)

## Name and password

```tsx
import { useState } from 'react'

export default function AccountFields() {
  const [value, setValue] = useState<string | null>('')
  return <>
    <MpInput aria-label="Name" value={value} onChange={setValue} clearable placeholder="Name" />
    <MpInputPassword aria-label="Password" />
  </>
}
```

[Default value and remounting](../example/default-value.en-US.tsx)

[Clear value and keyboard deletion](../example/empty-value.en-US.tsx)

In popup mode the field shows its current value and a right arrow. Click the field, or focus it and press Enter or F2, to open the editor.

The `onClick` handler receives a mouse event on the field wrapper. Use `event.target` for the clicked element and the input ref for the native control. Clicking a non-interactive prefix focuses the input. The clear button runs `onClear` and returns focus to the input. Disabled fields suppress `onClick`.

Use `onValueChange(value)` to update a controlled value. During direct editing it runs before `onChange`. In the popup editor the parent receives the value when the edit is accepted.

When a parent supplies `value` and later removes it or sets it to `undefined`, the field becomes editable with an empty value. This switch does not trigger `onChange`.

With `modelModifiers={{ trim: true }}`, `onChange` receives text with its leading and trailing whitespace removed. An uncontrolled field keeps the whitespace visible until commit. During IME composition, the field waits for the candidate to be confirmed before applying the length limit and trimming the value.

Import `inputProps`, `inputPasswordProps`, `inputGroupProps` from the package root or `/input`. Call `Input.setPropsDefaults({ maxLength: 40 })` at application startup to configure defaults. Explicit field props take precedence. Set a configured key to `undefined` to restore its original default.

The native input uses `autocomplete="off"`.

In direct edit mode, set the `form` prop on Input and Button to the same form ID to associate controls outside the form. A button with `htmlType="submit"` runs native validation. Use `new FormData(form, event.submitter)` to include the activated button’s name and value.

Resetting the native form restores an uncontrolled Input to its original `defaultValue`. A controlled Input displays its current `value`. The reset itself does not call `onChange` or `onCommit`.

In the popup editor, pressing Enter to choose an IME candidate keeps the draft open. If the parent replaces `value` during composition, the editor requests to close. When the parent keeps `open={true}`, the field displays the replacement value and discards late input from the previous composition.

If the suffix contains a dialog, you can dismiss it while composing text there and still press Enter to confirm the outer input draft.

Loading leaves the input editable. Both the default indicator and the bottom line set the native input’s `aria-busy` to true while loading. When loading ends, the input restores the supplied native value, including an explicit false.

Read mode and the popup trigger also show a loading indicator. You can open and edit the field while it loads. An outstanding save temporarily disables the editor. If the save is declined, the draft becomes editable again.

## Clear and empty strings

Clear publishes null. Deleting the last character with Backspace publishes an empty string.

```tsx
import { useId, useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function EmptyKeyword() {
  const id = useId();
  const [keyword, setKeyword] = useState<string | null>("Pickup");
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><section>
    <p>Clearing the field sets its value to null. Deleting the last character with Backspace sets it to an empty string.</p>
    <MpForm model={{ keyword }} layout="vertical">
      <MpForm.Item field="keyword" label="Keyword" htmlFor={id}>
        <MpInput id={id} editMode="direct" value={keyword} onValueChange={setKeyword} clearable emptyValue={null} />
      </MpForm.Item>
    </MpForm>
    <MpInput aria-label="Edit keyword in popup" editMode="popup" value={keyword} onValueChange={setKeyword} clearable emptyValue={null} />
    <button type="button" onClick={() => setKeyword("Pickup")}>Restore initial value</button>
    <p>Current model <output>{JSON.stringify(keyword)}</output></p>
  </section></MpLocaleProvider>;
}
```

## Edit and confirm

Confirm to save the draft. Cancel restores the previous name.

The Clear button in the popup footer sets the draft to `emptyValue` and returns focus to the input. Cancel keeps the saved value. Confirm publishes the cleared value.

```tsx
import { enUS } from "@maple-design/ui-react/locale";
import { useRef, useState } from "react";
import { type InputHandle } from "@maple-design/ui-react/input";

export default function EditName() {
  const editor = useRef<InputHandle>(null);
  const [name, setName] = useState<string | null>("Sam");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <button type="button" onClick={() => editor.current?.select()}>Select name</button>
      <MpForm>
        <MpForm.Item label="Name">
          <MpInput instanceRef={editor} clearable emptyValue={null} editMode="popup" value={name} onChange={setName} />
        </MpForm.Item>
      </MpForm>
      <p>Saved name: {name ?? "Not provided"}</p>
    </MpLocaleProvider>
  );
}
```

## Custom clear button

Enable `clearable` and use `renderClearIcon={({ buttonProps }) => ...}` to render a button. Spread `buttonProps` onto your button to keep the localized accessible name, focus handling and clear action.

## Controlled input formatting

Type a letter in the middle of the number. The field keeps its digits and you can continue typing at the same position.

```tsx
import { useState } from "react";

export default function ParcelNumber() {
  const [number, setNumber] = useState("1234");
  return <label>Parcel number
    <MpInput name="parcelNumber" data-field="parcel-number" inputMode="numeric"
      value={number} onChange={text => setNumber((text ?? "").replace(/[^0-9]/g, ""))} />
  </label>;
}
```

## Grouped password input

Showing or hiding the password preserves the current selection and its direction. When controlling `visibility`, use `onVisibilityChange` to decide when to apply the change.

```tsx
import { useState } from "react";

export default function AccessPhrase() {
  const [reading, setReading] = useState(false);
  return <>
    <MpForm readPretty={reading}>
      <MpInput.Group>
        <MpInput.GroupLabel>Access phrase</MpInput.GroupLabel>
        <MpInput.Password aria-label="Access phrase" defaultValue="demo-pass" defaultVisibility />
      </MpInput.Group>
    </MpForm>
    <button type="button" onClick={() => setReading(!reading)}>{reading ? "Return to editing" : "View read mode"}</button>
  </>;
}
```

## Prefix and suffix descriptions

The website example uses `aria-describedby` to associate the domain input with its visible `https://` prefix and `.com` suffix. Each instance uses `useId()` so that multiple domain fields on the same page reference their own descriptions. [View the complete example](../example/group.en-US.tsx)

In direct edit mode, clicking Clear while choosing an IME candidate preserves the draft. After composition ends, clearing calls `onClear` before resolving an `emptyValue` function. If the function returns the current value, the field still calls `onChange` and skips `onCommit`.

Use `InputEmits` to type a set of input callbacks and `InputSlots` for `prefix`, `suffix`, `renderRead`, and `renderClearIcon`. The password field also accepts `onVisibilityChange` and `onVisibilityUpdate` through `InputPasswordEmits` and uses `InputPasswordSlots` for its content. `InputGroupSlots` describes the group’s children. In direct editing mode, a ref typed with `InputExpose` or `InputPasswordExpose` gives access to the native input, including `focus()`, `select()`, and `blur()`. Import these types from the package root or `/input`.

In direct editing mode, clearing with `modelModifiers={{ trim: true }}` and a clear value of `" reset "` passes `"reset"` to `onValueChange` and the original `" reset "` to `onCommit`. Once the parent accepts the value, blurring the field does not commit it again.
