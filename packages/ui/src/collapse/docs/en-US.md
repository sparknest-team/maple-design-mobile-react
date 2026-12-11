# Collapse

```tsx
export default function DeliveryQuestions() {
  return <MpCollapse accordion defaultValue={["delivery"]}>
    <MpCollapse.Item name="delivery" title="Delivery options" headingLevel={3}>Standard delivery usually takes three days.</MpCollapse.Item>
    <MpCollapse.Item name="returns" title="Return policy" headingLevel={3}>You can request a return after delivery.</MpCollapse.Item>
  </MpCollapse>;
}
```

See [all examples](examples.en-US.md) for nested panels, icon placement, borders, extra actions, and batch toggling.

## Public API

- `Collapse` uses `defaultValue` to initialize uncontrolled expansion. With `value`, the caller can adopt the proposed names through `onValueChange(names)`. The `onChange(names, event)` callback then reports the proposal and its triggering event. In `accordion` mode, the value remains an array of panel names and at most one panel opens.
- `Collapse.Item` is the named `CollapseItem` export. `name` accepts a string or number, `headingLevel` accepts 1 through 6, and `region` controls whether the panel is a named region. Press Enter or Space on a focused header to toggle it.
- An explicit parent `showExpandIcon` overrides the item setting. `expandIcon` receives `{ expanded, disabled, position }`, with item renderers taking precedence. Clicks inside `extra` can run a separate action.
- Set `destroyOnHide` on the group or an item to unmount closed content after its transition. Reopening during the transition preserves the content.
- `CollapseInstance.toggleAll({ expand, skipDisabled })` accepts `true`, `false`, or `"inverse"`. Skipping disabled panels preserves their expansion state. In accordion mode, the method leaves the state unchanged.
