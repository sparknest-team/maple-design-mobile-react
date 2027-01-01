# Radio

[API reference](./api.en-US.md)

```tsx
import { useState } from "react";

export default function DeliverySpeed() {
  const [submitted, setSubmitted] = useState("");
  return <MpForm onSubmit={(_result, event) => {
    setSubmitted(String(new FormData(event.target as HTMLFormElement).get("delivery-speed") ?? ""));
  }}>
    <MpRadio.Group aria-label="Delivery speed" name="delivery-speed" defaultValue="standard">
      <MpRadio required value="standard">Standard delivery</MpRadio>
      <MpRadio value="express">Express delivery</MpRadio>
    </MpRadio.Group>
    <MpButton htmlType="submit">Save delivery method</MpButton>
    <output>{submitted}</output>
  </MpForm>;
}
```

## Selection and keyboard navigation

Use `value` and `onChange` on the group to control the selected option. Use `defaultValue` to initialize an uncontrolled group. A standalone Radio uses `checked` (`defaultChecked` when uncontrolled) for its checked state and `value` to identify its option. Options can be strings, finite numbers or booleans. A group with a `name` submits the selected native input with the form.

Tab enters the group at the selected enabled option, or at the first enabled option when the selection is absent. Arrow keys move in the rendered order and wrap at either end. Left and right follow the reading direction. Home and End move to the first and last enabled options. Read-only options can receive focus. The native input owns the checked state.

Set `variant="capsule"`, `variant="enclosed"`, or `variant="outline"` for segmented or collapsed-outline button options. Pass `options` for data-driven rendering and `fieldNames` for custom keys. An option loader receives a query and an abort signal. A replaced request cannot overwrite the current options. Use `readPretty` to show the selected label, and `beforeCommit` to validate an edit before publishing it.

## Data-driven groups

```tsx
import { useState } from "react";

const pickupPoints = [
  { id: 0, title: "Market" },
  { id: 1, title: "Station" },
  { id: 2, title: "Airport", closed: true },
];

export default function PickupOptions() {
  const [pickupId, setPickupId] = useState(0);

  return (
    <section>
      <p>Delivery window</p>
      <MpRadio.Group aria-label="Delivery window" defaultValue="Morning" options={["Morning", "Afternoon"]} />
      <p>Pickup point</p>
      <MpRadio.Group
        aria-label="Pickup point"
        value={pickupId}
        onChange={value => { if (typeof value === "number") setPickupId(value); }}
        options={pickupPoints}
        fieldNames={{ value: "id", label: "title", disabled: "closed" }}
        renderLabel={({ data, checked }) => checked ? <strong>{String(data.label)}</strong> : String(data.label)}
      />
      <output>Selected pickup ID: {pickupId}</output>
    </section>
  );
}
```

## Group membership and form state

An item joins its enclosing group by default. Set `disabled={false}`, `readOnly={false}` or `error={false}` on the group to override the corresponding form state. When the group enables a restriction, its members inherit it even if a child supplies `false`.

Pass `uninjectGroupContext` on the first render for an item that manages its selection independently and inherits state directly from the form. Membership is determined at mount. To switch modes, change the item’s React `key` to remount it.

Use `onChange` to update the controlled value. It receives the proposed value before `onChange`.

## Read-only and asynchronous options

Entering read-only cancels the option request. Returning to edit mode reloads the options. Stale responses are ignored, and the newest options reflect the current controlled value. [Open the bilingual example](#components/radio)
