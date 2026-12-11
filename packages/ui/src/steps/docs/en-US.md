# Shipment progress

When steps are rendered through a React portal, horizontal arrow keys follow the nearest DOM direction or the direction supplied by LocaleProvider. Changing direction updates keyboard navigation immediately. Arrow keys move focus. Enter or Space selects the focused step.

Pass `modelValue` for controlled state. Activation calls `onValueChange` with the proposal, then `onChange` with the next step, previous step, and native event.

```tsx
import { useState } from "react";
import { type StepsType } from "@maple-design/ui-react/steps";

export default function ShipmentProgress() {
  const [current, setCurrent] = useState(2);
  const [type, setType] = useState<StepsType>("default");
  return (
    <>
      <label>
        Step appearance
        <select value={type} onChange={event => setType(event.target.value as StepsType)}>
          <option value="default">Default</option>
          <option value="arrow">Arrow</option>
          <option value="dot">Dot</option>
          <option value="navigation">Navigation</option>
        </select>
      </label>
      <MpSteps type={type} aria-label="Shipment progress" modelValue={current} changeable onValueChange={setCurrent}>
        <MpSteps.Step title="Received" />
        <MpSteps.Step title="Packing" />
        <MpSteps.Step title="Dispatched" />
      </MpSteps>
    </>
  );
}
```
