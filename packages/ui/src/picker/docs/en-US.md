# Picker

Import the named `Picker` component from `@maple-design/ui-react/picker` for an inline picker, or call `showPicker` to display a bottom sheet. Import `@maple-design/ui-react/picker/style` for styles.

[Complete delivery time example](../example/demos/PickerDemo.en-US.tsx)

Pass an array of option arrays for independent columns. With `cascade`, pass a tree of options whose child arrays default to the `children` field. Use `defaultValue` for an initial selection. Change, confirm, and cancel callbacks receive arrays of values, indexes, and original options, in that order. Arrow keys, Home, and End navigate enabled options in a column.

The Promise returned by `showPicker(options)` resolves with `state: "confirm"` or `state: "cancel"` and the selected `values`, `indexes`, and `options`. Calling `showPicker.close()` or replacing an unanswered picker with another resolves the previous call with `{ state: "close" }`.

A component ref exposes `confirm()` and `cancel()`. Both use the current selection when called. Closing a dynamic picker or unmounting the component deactivates saved methods.

## Cascading region picker

```tsx
import regions from "@maple-design/ui-react/json/area.json";

export default function DeliveryRegion() {
  return <MpPicker title="Delivery region" cascade columns={regions}
    columnLabels={["Province", "City", "District"]} />;
}
```

For a controlled wheel, pass the selected array to `value` and its setter to `onValueChange`. When a selection settles, `onChange` receives the values, indexes and options first. Use `PickerEmits` for events and `PickerSlots` for custom toolbar content.

The wheel retains a local candidate when the owner keeps the same `value` array. Passing a new `value` array synchronizes the wheels. Confirm and cancel report the current candidates. Changing `optionHeight`, `optionCount` or `columnsCount` stops scrolling and preserves retained columns without publishing a value change.

## Keyboard and reduced motion

Tab focuses each available wheel, Up and Down skip disabled options, and Home and End move to the first and last available options. A column without available options leaves the Tab order. Reduced-motion preferences skip the scroll animation and commit wheel selection immediately.

Touch scrolling can stop on a disabled row. It reports that row as the current candidate and disables confirmation until an available row is selected. Clicking a disabled row leaves the selection in place.
