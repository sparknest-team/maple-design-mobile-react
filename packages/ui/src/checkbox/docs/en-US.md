# Checkbox

[API reference](./api.en-US.md)

```tsx
import { useState } from "react";
import { type CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function EmailPreferences() {
  const [selected, setSelected] = useState<CheckboxValue[] | null>(["delivery"]);
  return <MpCheckbox.Group aria-label="Email preferences" value={selected} onChange={setSelected}>
    <MpCheckbox value="product">Product updates</MpCheckbox>
    <MpCheckbox value="delivery">Delivery alerts</MpCheckbox>
  </MpCheckbox.Group>;
}
```

## Selection

For a standalone checkbox, pass `checked` and `onChange` to control selection, or set `defaultChecked` for the initial state. A boolean represents one choice. An array represents a collection, with `value` identifying the option. Set `indeterminate` to display mixed state independently of the submitted value.

A group accepts `value` or `defaultValue`. Its `name` applies to the native checkbox inputs. `max` limits the number of selected values. The group ref exposes `checkAll()` and `inverseAll()`. Both follow the rendered order and retain selected disabled, read-only and unloaded values.

Pass an array to `options` to generate the choices. An option loader receives an empty query and a context with an abort signal. Use `fieldNames` to map business fields and `onLoadError` to handle a failed request. Each checkbox ref exposes `toggle(checked?)`, `focus(options?)` and `blur()`.

## Confirm changes

```tsx
export default function NotificationChannels() {
  return <MpCheckbox.Group
    aria-label="Notification channels"
    editMode="popup"
    clearable
    defaultValue={["email"]}
    options={[
      {value: "email", label: "Email"},
      {value: "sms", label: "Text message"},
    ]}
  />;
}
```

With `readPretty`, the group displays the selected option labels. `emptyText` controls the empty state. In the editor, selections remain in the draft until confirmation. Escape discards the draft and returns focus to the field. Use `beforeCommit` to validate a proposed change. A change to the controlled selection cancels a pending confirmation.

Call `Checkbox.setPropsDefaults({ ripple: false })` before mounting to configure checkbox instances in this library. A prop on an individual checkbox takes precedence.

Calling a previously saved `checkAll` or `inverseAll` method while the editor is closed returns a copy of the current selection. After unmount, both methods return the last accepted selection. You can modify the returned array without changing the group.

## Group membership and form state

An item joins its enclosing group by default. Set `disabled={false}`, `readOnly={false}` or `error={false}` on the group to override the corresponding form state. When the group enables a restriction, its members inherit it even if a child supplies `false`.

Pass `uninjectGroupContext` on the first render for an item that manages its selection independently and inherits state directly from the form. Membership is determined at mount. To switch modes, change the item’s React `key` to remount it.

Use `onValueChange` to update the controlled value. It receives the proposed value before `onChange`.

## Read-only and asynchronous options

Entering read-only cancels the option request. Returning to edit mode reloads the options. Stale responses are ignored, and the newest options reflect the current controlled value. [Open the bilingual example](#components/checkbox)
