# Time

[Time text entry](../example/demos/TimeTextEntry.en-US.tsx)

`emptyValues` controls which model values count as empty. `emptyValue` sets the value submitted on clear. A field's empty-value list overrides Form.Item and Form settings and also applies to required validation. [Required time with a custom empty value](../example/demos/RequiredTime.en-US.tsx)

[Time bounds](../example/demos/TimeBounds.en-US.tsx)

[Selection and commit events](../example/demos/SelectionEvents.en-US.tsx)

If a controlled popup stays open after confirmation, the same draft submits once. Selecting a new time allows another confirmation. [See the example](../example/demos/RejectedClose.en-US.tsx).

When the panel becomes editable again, Now immediately reflects the current local time and disabled-time rules. Confirm the selection to commit it.

[Field example](../example/demos/TimeExample.en-US.tsx)

With `clearable`, you can supply a function as `emptyValue`. The field calls it each time you clear. In popup mode, Cancel keeps the original value and Confirm commits the cleared value.

Use `onValueChange(value)` to receive the committed value from a field or standalone picker. Use `onChange` when you need the local dates as well. The value callback runs first when both are supplied. Canceling the editor discards the draft.

Use format="HH:mm" to display hours and minutes. Set min and max for the available window and step for the minute interval. Store the value from onChange to control the pickup time.

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](../example/demos/OpenTriggerTarget.en-US.tsx)

With the default picker-only input, press Enter or release the Space key to open the panel. Tab and Shift+Tab close the panel and continue normal focus navigation. With `inputEditable`, Space enters text and Enter submits an edited time.

Use a nonempty list of distinct field names in the order the wheels should appear. For example, `timeFields={["minute", "hour"]}` places minutes first. When the model format includes seconds, editing these columns preserves the selected seconds.

On the standalone picker, `defaultValue` sets the initial selection. If you later supply `value` and then clear it, confirmation stays disabled until you choose a valid time.

Import `TimeInstance` and `TimePickerInstance` from `@maple-design/ui-react/time`. The field ref provides `focus()` and `blur()`. The standalone picker ref points to its root `div`.

Use `timePickerProps` for the panel’s `className`, `style`, and native attributes. Set `format`, `min`, `max`, and selection callbacks on the field. The field’s `popupContainer` takes precedence over `popupProps.popupContainer`.

```tsx
import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function PickupTime() {
  const [value, setValue] = useState<TimeModelValue>("09:30");
  return <div>
    <label htmlFor="pickup-time">Pickup time</label>
    <MpTime name="pickupTime" required editMode="direct" id="pickup-time" value={value} onValueChange={setValue} format="HH:mm"
      renderSuffixIcon={({popupOpen}) => <span aria-hidden="true">{popupOpen ? "▴" : "▾"}</span>}
      min="09:00" max="17:30" step={{minute: 15}} showNowButton={false}/>
    <MpTime aria-label="Scheduled delivery time" defaultValue="14:00" format="HH:mm"
      min="13:00" max="18:00" step={{minute: 30}} showNowButton={false}/>
    <output>{typeof value === "string" ? value : ""}</output>
  </div>;
}
```

Use `TimeEmits` for field events such as opening or clearing, and `TimeSlots` for custom field content. For a standalone panel, use `TimePickerEmits` and `TimePickerSlots`.

## TimePicker

[Panel options and interaction example](../example/demos/TimePickerOptions.en-US.tsx)

Try selecting a draft, replacing it externally, and switching to immediate submission. [Complete confirmation example](../example/demos/TimePanelDemo.en-US.tsx)

[Dynamic steps and controlled confirmation](../example/demos/DynamicTimeSteps.en-US.tsx)

[Default value and controlled panel](../example/demos/TimeFieldDefaultState.en-US.tsx)
