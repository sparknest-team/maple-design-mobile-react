# Switch

[API reference](./api.en-US.md)

```tsx
import { useState } from "react";

export default function DeliveryUpdates() {
  const [enabled, setEnabled] = useState(false);
  return (
    <label>
      Delivery updates
      <MpSwitch value={enabled} onValueChange={next => setEnabled(next === true)}
        aria-label="Delivery updates" checkedText="Enabled" uncheckedText="Disabled" />
    </label>
  );
}
```

## Save after confirmation

```tsx
import { useState } from "react";
import { type SwitchValue } from "@maple-design/ui-react/switch";

export default function DeliveryEditor() {
  const [setting, setSetting] = useState<SwitchValue | null>(null);
  return (
    <section>
      <MpSwitch aria-label="Delivery updates" editMode="popup" clearable emptyValue={null}
        emptyText="Not set" checkedValue="Enabled" uncheckedValue="Disabled"
        value={setting} onValueChange={setSetting} />
      <p>Current setting</p>
      <MpSwitch readPretty aria-label="Current setting" emptyText="Not set" value={setting} />
    </section>
  );
}
```

Import `switchProps` from the package root or the `/switch` subpath. Use `Switch.setPropsDefaults({ variant: "round" })` to set the default shape. Set `variant` on an individual switch to override it.

The four variants are `circle` (default), `round`, `line`, and `tonal`. Sizes are `sm`, `md`, and `lg`. The small size and the line variant hide both `checkedText` and `uncheckedText`. Give the switch an accessible name, such as “Delivery updates”, that stays the same in both states.

## Pending changes

Changing between controlled and uncontrolled mode while `beforeChange` is pending aborts its signal, even when the displayed value stays the same. Replacing only the guard lets the pending check finish. If it succeeds, the switch calls the current `onChange` listener. The next activation uses the new guard.

## Custom empty values for required fields

Set `emptyValues` on each required control to treat unchecked `false` or unassigned `0` as empty. The form keeps the original model value.

[View the complete example](../example/demos/ChoiceRequiredValues.en-US.tsx)
