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
      <MpFormItem label="Step appearance">
        <MpSelect aria-label="Step appearance" clearable={false} value={type} onValueChange={value => setType(value as StepsType)}>
          <MpOption value="default">Default</MpOption>
          <MpOption value="arrow">Arrow</MpOption>
          <MpOption value="dot">Dot</MpOption>
          <MpOption value="navigation">Navigation</MpOption>
        </MpSelect>
      </MpFormItem>
      <MpSteps type={type} aria-label="Shipment progress" modelValue={current} changeable onValueChange={setCurrent}>
        <MpSteps.Step title="Received" />
        <MpSteps.Step title="Packing" />
        <MpSteps.Step title="Dispatched" />
      </MpSteps>
    </>
  );
}
```
