Select a start and end date.

## Basic examples

### Date Range

In `endpoint` mode, click either summary at the top to switch the edited endpoint. Each opening selects the start endpoint (or the end when only the start is locked) and returns the calendar to the start date when available, clamped to date bounds; explicitly controlled `pickerValue` remains owned by the caller. Confirm changes the edited endpoint and cancel preserves committed values.

Summary blocks have no visible start/end captions. The active endpoint is highlighted. Summary buttons and the footer view button support Tab, Enter and Space, with `aria-pressed` indicating selection. Switching views does not commit; cancel restores committed values.

Form date-range **field** that opens `DateRangePicker`. Range panel demos are included below on this page; there is no separate date-range-picker documentation route. Same interaction as `Date`: Cancel discards draft; Confirm writes `value`.

- Uses `interactiveMode="scroll"` by default (`page` and `line` calendar views are also available); in `endpoint` mode, `interactiveMode="picker"` selects date columns.
- `showTime`: a half-hour quick time Picker beside the calendar and a footer button for detailed time columns.

<demo src="../example/demos/DateRangeBasicUsage.en-US.tsx"></demo>

### Date Time Range

Use `timeFields={["hour", "minute"]}` to show hours and minutes. Set `format` and `valueFormat` to minute precision for the displayed text and saved string.

<demo src="../example/demos/DateRangeDateTimeField.en-US.tsx"></demo>

### Formatted Value

`format` controls display; `valueFormat` controls the model and emitted value. The examples produce `"2026-09-10"`, `"2026-09"` and `["09-10", "10-10"]` directly. `MM-DD` has no year and parsing uses the current year; it cannot express cross-year ordering or a leap day in a specific year. For those cases retain `YYYY-MM-DD` and map the submitted payload in application code. The default interactive mode is `scroll` and the default timezone remains browser-local.

Choose the saved format with `valueFormat`. Year, month and day precision default to `YYYY`, `YYYY-MM` and `YYYY-MM-DD`.

<demo src="../example/demos/DateRangeStringModels.en-US.tsx"></demo>

### Month Range

<demo src="../example/demos/DateRangeMonth.en-US.tsx"></demo>

### Year Range

<demo src="../example/demos/DateRangeYear.en-US.tsx"></demo>

### Quarter Range

Select both start and end quarters side by side on paired wheels with the default `part` grouping, or switch to a single wheel per endpoint with `rangeGrouping="endpoint"`.

<demo src="../example/demos/QuarterRange.en-US.tsx"></demo>

### Week Range

<demo src="../example/demos/DateRangeWeek.en-US.tsx"></demo>

## Range grouping and rules

### Date-time grouping

In `part` mode, the footer button shows the start and end times. In `endpoint` mode, select a date at the top to see its time on the button. Select the time to open the time wheels, then select the date range or active date on the same button to return to the calendar.

<demo src="../example/demos/DateRangeExample.en-US.tsx"></demo>

### Range grouping

The default is `part`. The calendar shows the start/end switcher in `endpoint` mode. In the paired time view, captions show both times. Use either wheel group to choose which endpoint Now updates.

Use `endpoint` when the dates are far apart or you often change one end. For example, when extending an annual contract, select End and change the expiry date while keeping the original start date. Use the default `part` to select a range such as a weekend in two clicks.

Choose an endpoint to edit with `endpoint`. With `part`, choose the start and end on one calendar. For a date-time range, use the clock below to edit both times.

With the default grouping, picking dates in reverse swaps the dates and keeps each endpoint's time. Reversed times on the same day swap. When editing by endpoint, an end before the start disables confirmation until corrected.

<demo src="../example/demos/DateRangeGrouping.en-US.tsx"></demo>

### Bounds and endpoint rules

On mobile, you can adjust the end date independently. Confirm commits the range; Cancel discards the draft. This demo allows September only and disables Sundays for the end date.

Changing `min` or `max` updates the selectable dates immediately. The bound selection keeps its value.

<demo src="../example/demos/DateRangeLimits.en-US.tsx"></demo>

## Appearance and date presentation

### Appearance combinations

Use this example for booking and query date ranges. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

<demo src="../example/demos/DateRangeAppearanceComparison.en-US.tsx"></demo>

### Custom Separator

<demo src="../example/demos/DateRangeSeparator.en-US.tsx"></demo>

### Intro

Date range selection **panel**. Embed alone when you only need the panel.

In `endpoint` mode, the top summary displays start and end values in separate background blocks without captions or a chevron. Clicking a summary selects and highlights the endpoint. Existing endpoints navigate to their date; empty endpoints preserve the current calendar viewport.

- Calendar modes (`scroll` by default, `page`, `line`): in `endpoint` mode, a single-selection calendar highlights only the active endpoint, without range bands. Time wheels appear below the calendar when `showTime` is enabled.
- `interactiveMode="picker"`: date columns for the selected endpoint, using 1/2/3 columns for year/month/date.
- With time enabled, the clock button at the bottom right opens the detailed time Picker and changes to a calendar icon for returning to the date view.
- Detailed time uses 2 columns without seconds or 3 with seconds, with matching unit labels. Endpoint switching preserves the view and the other endpoint. Viewing or switching does not round or commit a time.
- Date-only ranges hide the quick time Picker and view button.

Form field: [`DateRange`](/en-US/components/date-range/). Single date panel: [`DatePicker`](/en-US/components/date/#date-picker).

## Value model and text input

### Text entry and panel selection

Typed input follows `format` and is saved using `valueFormat`. A formatting function only supplies the display text.

<demo src="../example/demos/DateRangeTextEntry.en-US.tsx"></demo>

On the standalone `DateRangePicker` with `showTime`, the lightning button opens quick ranges such as Last 7 days. Choose a preset to stage both endpoints, then confirm. Custom `shortcuts` replace the built-in presets. In endpoint mode, the half-hour list beside the calendar changes only the active endpoint's time.

Now only stages a draft and still requires confirmation by default; pass `showNowButton={false}` to hide it.

## Content and presentation

### Cross-month, DST and endpoint locks

<demo src="../example/demos/DateRangeZonedField.en-US.tsx"></demo>

### Basic Usage

In `endpoint` mode, the panel header retains the start and end date summaries so you can click either summary to switch the edited endpoint; the lower summary shows the active endpoint's date and time. Each opening edits the start endpoint by default and navigates to the start date in the summary, or automatically selects the end endpoint when only the start is locked. Dates outside bounds clamp to the nearest bound, while explicitly controlled `pickerValue` remains owned by the caller. Moving focus between start and end inputs does not trigger blur on the whole field.

In `endpoint` mode, the top start/end summaries remain visible with the active endpoint highlighted and locked endpoints disabled. The bottom-right clock button opens the detailed time Picker and the calendar button returns to the date panel; switching views does not commit, and Cancel restores the committed value. Empty selections show "Select start / Select end"; choosing only one endpoint keeps the draft, and confirmation requires two complete endpoints in valid order.

### Interactive Mode

Both fields and standalone panels support `interactiveMode="scroll | page | line | picker"` to switch among the three calendar views and Picker wheels; the example also supports date-time ranges. Field `editMode` selects the container. Empty calendar summaries display "Select start / Select end"; both valid endpoints are required to confirm.

<demo src="../example/demos/DateRangeCalendarMode.en-US.tsx"></demo>

Picker wheels stage missing endpoints when opened and show the candidate dates in the summaries, so confirmation does not require scrolling first. An empty range starts at the same valid date/time; a missing endpoint prefers the existing endpoint. Bounds, disabled rules and endpoint locks remain enforced. Without a valid candidate, confirmation stays disabled. Initialization emits no `onSelect`, `onChange`, or controlled `value` updates: Confirm saves the draft and Cancel discards it. Returning to the calendar keeps the draft.

Field `editMode` selects the `direct` / `popup` container; both `DateRange` and standalone `DateRangePicker` use `interactiveMode` for panel interaction.

### Type

<demo src="../example/demos/DateRangeTypes.en-US.tsx"></demo>

### With FormItem

<demo src="../example/demos/DateRangeWithFormItem.en-US.tsx"></demo>

## Interaction and field configuration

### Interaction state comparison

Toggle read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

Use this example for booking and query date ranges. Adjust read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

<demo src="../example/demos/DateRangeInteractionStates.en-US.tsx"></demo>

### Rejected controlled close

The parent may reject a close request and keep the range panel open. Repeating confirmation of one selection neither submits nor requests another close. Changing an endpoint starts a new confirmation transaction. In calendar mode, the first click chooses a new start and the second chooses the end; an equal controlled-array rerender preserves the first click.

Edits in the popup update a draft. Confirm to update `value`, or cancel to keep the previous value. Use `beforeCommit` to validate a save.

<demo src="../example/demos/RejectedClose.en-US.tsx"></demo>

### Field viewport and shortcut events

Pass a nonempty `shortcuts` array to the field or standalone picker. Tap the lightning button to open the presets, choose a range, then confirm.

Listen for `onPickerValueUpdate` on the field and write the requested viewport back to `pickerValue`. Navigating leaves the selection intact.

| Event | Description | Parameters |
| --- | --- | --- |
| `onPickerValueUpdate` | Request calendar viewport update | `value: DateSelection` |
| `onPickerValueChange` | Viewport request and formatted payload | `value, date(s), formatted text(s)` |
| `onSelectShortcut` | Accepted shortcut object | `shortcut: DateShortcut` |

Use the calendar arrows to change the displayed month. Choose a shortcut and confirm to apply it.

Changing the first weekday rearranges the calendar and keeps the current selection.

<demo src="../example/demos/DateRangeFieldTools.en-US.tsx"></demo>

### Range panel interaction

Date and date-time ranges edit only the active endpoint in endpoint mode. Neither manual selection nor Now swaps endpoints. Reversed drafts show a red footer message and disable Confirm until corrected; correcting the range still requires explicit confirmation. Cancel discards the draft. Bounds, disabled date/time rules and locked endpoints remain enforced.

`disabledDate` restricts the start and end. A range may span disabled interior units; it is not scanned unit by unit or automatically truncated. The same rule applies to dates, months, and years. Disabled interior cells stay gray. Paging preserves the selected first endpoint and clears hover previews; reverse clicks are ordered chronologically.

### Field and embedded panel

Fields own input and popup state; panels embed directly. `dayStartOfWeek` accepts integer 0-6 (Sunday=0), with reactive range-calendar updates. Nested Options configure presentation only, not values, formats, bounds or disabled rules.

The "Disable day 20 as the end" switch changes `disabledDate` dynamically. A pending 10-20 range cannot commit while blocked; the committed model stays unchanged. Unblocking only restores confirmation eligibility, without committing. Day 20 remains valid as the start.

Date headings, weekdays and action labels follow the local language settings. Wrap the relevant components in `LocaleProvider` to change their language together.

<demo src="../example/demos/DateRangeEntryBoundary.en-US.tsx"></demo>

### Shortcuts and calendar viewport

`DateRangePicker` also supports `shortcuts`, `previewShortcut` and `pickerValue` / `defaultPickerValue`. Range viewports have two dates; shortcuts cannot change locked endpoints and previews do not commit. Callbacks: `onPickerValueUpdate`, `onPickerValueChange(value, dates, texts)`, `onSelectShortcut(shortcut)`. See [Date](/en-US/components/date/) shortcuts. `DateRange` accepts these props and fires these callbacks directly.

### Current endpoint selection

`showCurrent` controls highlighting only. Range fields provide Now by default, controlled by top-level `showNowButton` and editing only the active endpoint. Reversed ranges show a red warning and disable confirmation; `disabledDate` / `disabledTime` violations disable Now. See Date's current-date/range-policy example.

Top-level `showCurrent` alone controls highlighting. Nested `datePickerProps` rejects `showCurrent` / `showNowButton` to avoid ineffective/conflicting settings.

### Typed passthrough configuration

Use `DateRangePopupOptions` from `@maple-design/ui-react/date-range` for opt-in boundary checking. Published wide prop types and runtime precedence remain unchanged. Visibility, disabled state and owned updates belong to the host. Top-level `popupContainer` wins when defined (including `false`), otherwise the existing nested fallback applies. `Date` / `DateRange` filter owned state, rules and listeners; their interaction/offset settings and mobile `unmountOnClose` are fixed by the renderer.

```ts
import type { DateRangePopupOptions } from '@maple-design/ui-react/date-range'
```

<demo src="../example/demos/PopupPlacement.en-US.tsx"></demo>

### Copying and editing

Use `openTriggerTarget` to control pointer opening independently. In `icon` mode, clicking, focusing and typing do not automatically open the panel. `inputEditable` still controls editing. The suffix button, explicit keyboard commands and controlled `open` can open it.

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

### Clear within the edit draft

Clearing changes the draft. Confirm to submit `emptyValue`, or cancel to restore the previous range.

<demo src="../example/demos/DateRangeReferenceClear.en-US.tsx"></demo>

## DateRangePicker {#date-range-picker}

### Basic Usage

Embed the standalone panel directly when a calendar should stay mounted on the page.

<demo src="../example/demos/DateRangePickerBasic.en-US.tsx"></demo>

### Endpoint locks

Locking both endpoints does not block parent model updates, but dates and confirmation stay disabled. Unlocking the start afterward restores editing without submitting. Choosing 16 and confirming retains the new end 22 rather than restoring the old end 15.

"External range 18~22" updates the parent model directly: the pending draft synchronizes and the locked endpoint uses the new model as its baseline. This update adds no selection or confirmation events. Choosing 24 and confirming then commits 18~24, without restoring the old start.

Locking an endpoint after editing its draft does not authorize that draft to replace the committed endpoint. Confirmation stays disabled while that locked draft differs from the model. Unlocking preserves the draft and restores confirmation, but does not itself submit; explicitly confirm to commit.

An inverted candidate that would move a locked endpoint must be rejected before it changes a nested calendar draft. The committed range and displayed draft remain unchanged; a subsequent valid choice can still be confirmed. Range sorting must never silently relocate a locked endpoint.

This demo explicitly sets `disableConfirm={false}`. With one locked endpoint, a single date choice edits only the unlocked endpoint instead of starting a new two-click range. With both locked, date candidates expose disabled semantics and confirmation is unavailable; unlocking restores editing without submitting.

Use `disabled={[startLocked, endLocked]}` to retain a committed endpoint while editing the other draft. Confirmation writes the model; changing locks alone does not submit. Locking both endpoints blocks selection. This standalone panel does not demonstrate popup cancellation.

<demo src="../example/demos/DateRangePickerEndpointLock.en-US.tsx"></demo>

### Responsive range panels

Range values remain `[start, end]`; changing reading direction does not swap endpoints or commit drafts. Calendar range connections and boundary radii follow reading direction. In paged grids, Left/Right moves focus visually and Up/Down preserves date-row order. Endpoint editing and continuous range highlighting use different rendering paths. Popovers inherit the field's source direction.

Resize the preview container and compare the number and layout of calendar panels. Editing the start and end values remains independent of the responsive layout.

<demo src="../../date/example/demos/ResponsiveDatePanels.en-US.tsx"></demo>

Standalone `DatePicker` / `DateRangePicker` panels and inline fields share a 265px calendar width. Date and time controls appear side by side when space permits and wrap in narrow containers. Explicit `interactiveMode="picker"` selects wheels. Standalone confirmation and `renderActions` remain owned by the panel.

`readPretty` is an independent boolean alongside `readOnly` and `disabled`. It inherits from field to `FormItem` to `Form`; explicit `false` overrides the parent. The default is `false`. Reading mode renders no editor.

### Readonly

<demo src="../example/demos/DateRangePickerReadOnly.en-US.tsx"></demo>

### Interactive Mode

Standalone panels use `interactiveMode="scroll | page | line | picker"` to switch among calendar views and wheels. The example also supports date-time ranges. Switching modes preserves the selection; date and date-time selections are stored separately.

<demo src="../example/demos/DateRangePickerCalendar.en-US.tsx"></demo>

### Date Time Range

The default grouping is `part`. Set `rangeGrouping="endpoint"` to switch endpoints at the top. Choose **By date and time**, then tap the start and end dates on the same calendar. Tap the clock button at the bottom to adjust both times.

<demo src="../example/demos/DateRangePickerDateTime.en-US.tsx"></demo>

### Year / Month Range

<demo src="../example/demos/DateRangePickerType.en-US.tsx"></demo>
