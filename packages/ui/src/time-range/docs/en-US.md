# TimeRange

[Time text entry](../../time/example/demos/TimeTextEntry.en-US.tsx)

In direct editing mode, the Form.Item label names the group containing both time inputs. The panel trigger and custom suffix buttons keep their own actions. [Automatic labelling and required validation example](../example/demos/TimeRangeForm.en-US.tsx)

[Time bounds](../example/demos/TimeBounds.en-US.tsx)

[Selection and commit events](../example/demos/SelectionEvents.en-US.tsx)

If a controlled popup stays open after confirmation, the same draft submits once. Selecting a new time allows another confirmation. [See the example](../example/demos/RejectedClose.en-US.tsx).

When the panel becomes editable again, Now immediately reflects the current local time and disabled-time rules. Confirm the selection to commit it.

[Field example](../example/demos/TimeRangeExample.en-US.tsx)

Set `separator` to format the text between the start and end times. Use `Form.Item` to validate the range before saving, including when a user clears the draft. [Form and custom separator example](../example/demos/DeliveryWindowForm.en-US.tsx)

The captions above the paired wheels show both draft times. Interact with a wheel to choose which endpoint Now updates.

With `rangeGrouping="endpoint"`, the underline marks the endpoint being edited. The endpoint buttons show their times, or “—” when empty. The accessible description identifies the start or end.

With `clearable`, you can supply a function as `emptyValue`. The field calls it each time you clear. In popup mode, Cancel keeps the original value and Confirm commits the cleared value.

Use `onValueChange(value)` to receive the committed value from a field or standalone picker. Use `onChange` when you need the local dates as well. The value callback runs first when both are supplied. Canceling the editor discards the draft.

Set rangeGrouping="endpoint" to edit the endpoints separately and showNextDay to mark an overnight range. Give the field a name and read both endpoints in order with FormData.getAll.

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](../example/demos/OpenTriggerTarget.en-US.tsx)

With the default picker-only input, press Enter or release the Space key to open the panel. Tab and Shift+Tab close the panel and continue normal focus navigation. With `inputEditable`, Space enters text and Enter submits an edited time.

Use a nonempty list of distinct field names in the order the wheels should appear. For example, `timeFields={["minute", "hour"]}` places minutes first. When the model format includes seconds, editing these columns preserves the selected seconds.

The Now button identifies the active endpoint. After a controlled range is cleared, Now can select one endpoint. The selection callback can receive a missing endpoint and date. Confirmation requires both times.

On the standalone picker, `defaultValue` sets the initial selection. If you later supply `value` and then clear it, confirmation stays disabled until you choose a valid range.

Import `TimeRangeInstance` and `TimeRangePickerInstance` from `@maple-design/ui-react/time-range`. The field ref provides `focus()` and `blur()`. The standalone picker ref points to its root `div`.

Use `timeRangePickerProps` for the panel’s `className`, `style`, and native attributes. Set `format`, `min`, `max`, and selection callbacks on the field. The field’s `popupContainer` takes precedence over `popupProps.popupContainer`.

```tsx
import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function ServiceWindow() {
  const [window, setWindow] = useState<TimeRangeModelValue>(["22:00", "02:00"]);
  const [savedHours, setSavedHours] = useState("");
  return <div>
    <MpTimeRange aria-label="Overnight service window" value={window} onValueChange={setWindow}
      clearable emptyValue={() => []} rangeGrouping="endpoint" format="HH:mm" step={{minute: 30}} showNextDay showNowButton={false}/>
    <form onSubmit={event => {
      event.preventDefault();
      const hours = new FormData(event.currentTarget).getAll("openingHours");
      setSavedHours(hours.join(" – "));
    }}>
      <MpTimeRange name="openingHours" required editMode="direct" rangeGrouping="endpoint" inputEditable format="HH:mm" defaultValue={["09:00", "17:30"]}
        renderSeparator={() => <span>to</span>}
        placeholder={["Opening time", "Closing time"]}/>
      <button type="submit">Save hours</button>
      <output>{savedHours}</output>
    </form>
    <output>{window?.join(" – ")}</output>
  </div>;
}
```

Use `TimeRangeEmits` for field events such as opening or clearing, and `TimeRangeSlots` for custom field content. For a standalone panel, use `TimeRangePickerEmits` and `TimeRangePickerSlots`.

## TimeRangePicker

[Panel options and interaction example](../example/demos/TimeRangePickerOptions.en-US.tsx)

[Standalone picker with seconds](../example/demos/TimeRangeSeconds.en-US.tsx)

In direct mode, closing and reopening from the field trigger starts on the start time. Opening from an endpoint input edits that endpoint.

[Overnight labels and clearing](../example/demos/OvernightRange.en-US.tsx)

## Focus a start or end time

In popup mode, call `focus(1)` for the end wheel or `focus(0)` for the start wheel. Confirm to save the draft. Opening the field again starts with the start time. [Complete example](../example/demos/TimeRangeEndpointFocus.en-US.tsx)
