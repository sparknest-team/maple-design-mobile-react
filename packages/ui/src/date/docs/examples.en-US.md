Select a date, or enable time selection with `showTime`.

## Basic examples

### Date

<demo src="../example/demos/DateExample.en-US.tsx"></demo>

### Date Time

Use `timeFields={["hour", "minute"]}` to show hours and minutes. Set `format` and `valueFormat` to minute precision for the displayed text and saved string.

<demo src="../example/demos/DateTimeField.en-US.tsx"></demo>

### Formatted Value

Choose the saved format with `valueFormat`. Year, month and day precision default to `YYYY`, `YYYY-MM` and `YYYY-MM-DD`.

<demo src="../example/demos/DateModelFormats.en-US.tsx"></demo>

### Month

<demo src="../example/demos/DateMonth.en-US.tsx"></demo>

### Year

<demo src="../example/demos/DateYear.en-US.tsx"></demo>

### Quarter

<demo src="../example/demos/DateQuarter.en-US.tsx"></demo>

### Week

<demo src="../example/demos/DateWeek.en-US.tsx"></demo>

## Appearance and date presentation

### Appearance combinations

Use this example for selecting a date. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

<demo src="../example/demos/DateAppearanceComparison.en-US.tsx"></demo>

### Form control size comparison

Compare Input, Button, Select, date/time fields and other single-line controls at the same size. Field variants share the height scale; Button uses `outline` here. DatePicker/TimePicker are panels; this example uses Date/Time fields. The example includes selected and clearable values, removable tags and long multiple selections. Select/Cascader keep the same size height with `tagNowrap`. Long tag text uses ellipsis while removal icons remain available; tags scroll horizontally while clear and arrow controls stay outside the scrolling area. Hover, focus or tap truncated tag text to read its full content; dismiss with an outside click or Escape without changing the selected value. Restore values after clearing to repeat the comparison. Multiline text and wrapping multiple selections can grow with content.

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

### Intro

Form date field that opens `DatePicker` in a bottom popup when `editMode="popup"`, or an anchored popover when `editMode="direct"`. In popup mode, Cancel discards the draft and Confirm writes back to the controlled value.

### Type Overview

<demo src="../example/demos/DateTypes.en-US.tsx"></demo>

### Instance locale isolation

Date owners read the library's global Locale/Provider and keep `dayStartOfWeek` per instance. They do not switch the host Dayjs default locale or overwrite its base language data. Localized date metadata is registered under each library's own namespace; component instances and source code are not shared.

`valueFormat` is a stable English date protocol, including month-name tokens; `format` display and typed text use the UI language. Language changes do not rewrite or invalidate English month-name models. Numeric default protocols, `Date` objects and timestamps remain unchanged. The core Chinese locales and Maple built-in languages are loaded; other formats use already registered Dayjs language data, with a safe English fallback.

Date headings, weekdays and action labels follow the local language settings. Wrap the relevant components in `LocaleProvider` to change their language together.

<demo src="../example/demos/DateLocaleIsolation.en-US.tsx"></demo>

## Time and selection rules

### Time zones, DST and calendar views

`timeZone` accepts an IANA zone such as `America/New_York`. Dates and millisecond timestamps represent instants; strings represent civil time in that zone. Display, text entry, limits, shortcuts and disabled rules share this protocol. Event Dates remain actual instants. Omit the prop for existing host-local behavior. DST gaps are rejected, folds choose the earlier instant, and invalid zones block submission.

`interactiveMode` applies to both fields and standalone panels (`scroll` by default, plus `page`, `line`, and `picker`). `scroll` shows months between the limits with `useVirtualScroll` enabled by default; without limits, the initial viewport has a one-year window on each side. `line` separates weekday headings from a row of dates, reuses round date selection, and labels the visible week with its date range. Previous/next buttons move by one week. `picker` switches to column wheels. Navigation never commits a field draft. Day-precision date-time uses these views together with the existing quick-time and detailed wheels. Range summaries, endpoint locks, reversed-range feedback and confirmation remain owned by the existing field transaction. Non-day precision retains its existing renderer.

Virtual months have equal height and six week rows. Customize `--mp-date-calendar-scroll-height`, `--mp-date-calendar-month-height`, `--mp-date-calendar-row-height` and `--mp-date-calendar-line-height` together. Existing calendar color tokens cover both brands and light/dark modes. Disabling virtualization renders the entire range.

<demo src="../example/demos/DateTimeZoneViews.en-US.tsx"></demo>

### Multiple

<demo src="../example/demos/DateMultiple.en-US.tsx"></demo>

## Value model and text input

### String models: date, month and month/day ranges

`format` controls display; `valueFormat` controls the model and emitted value. The examples produce `"2026-09-10"`, `"2026-09"` and `["09-10", "10-10"]` directly. `MM-DD` has no year and parsing uses the current year; it cannot express cross-year ordering or a leap day in a specific year. For those cases retain `YYYY-MM-DD` and map the submitted payload in application code. The default interactive mode is `scroll` and the default timezone remains browser-local.

<demo src="../example/demos/DateStringValues.en-US.tsx"></demo>

### Text entry and panel selection

Typed input follows `format` and is saved using `valueFormat`. A formatting function only supplies the display text.

<demo src="../example/demos/DateTextEntry.en-US.tsx"></demo>

The mobile calendar button has these local extension variables:

| Variable | Default |
| --- | --- |
| `--mp-date-input-trigger-padding` | `0` |
| `--mp-date-input-trigger-outline-width` | `var(--mp-sys-space-1)` |
| `--mp-date-input-trigger-outline-color` | `var(--mp-sys-color-action-primary)` |
| `--mp-date-input-trigger-outline-offset` | `var(--mp-sys-space-1)` |

## Content and presentation

### Interactive Mode

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Calendar dates, months and years follow reading order; navigation icons mirror, while date values keep their meaning. In paged grids, Left/Right moves focus visually, Up/Down moves one row, and Home/End moves to the row boundary, skipping disabled items. Focus navigation does not select; Enter/Space keeps the existing selection behavior. Navigation is bounded by the displayed grid. Field popovers inherit their source direction.

Set `interactiveMode` (`scroll | page | line | picker`, default `scroll`) on either a field or a standalone panel to switch among continuous scrolling months, paged months, a single-week row, and column wheels.

<demo src="../example/demos/DateCalendarMode.en-US.tsx"></demo>

### With FormItem

<demo src="../example/demos/DateWithFormItem.en-US.tsx"></demo>

## Interaction and field configuration

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for selecting a date. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

<demo src="../example/demos/DateInteractionStates.en-US.tsx"></demo>

### Rejected controlled close

The parent may reject `onOpenChange(false)` and keep the panel open. An equal controlled-model echo does not reset the confirmed state, so repeated confirmation neither submits nor requests another close. A new date starts a new transaction. The demo shows the model, commit count, and close-request count.

Edits in the popup update a draft. Confirm to update the controlled value, or cancel to keep the previous value. Use `beforeCommit` to validate a save.

<demo src="../example/demos/RejectedClose.en-US.tsx"></demo>

### Field viewport and shortcut events

Set panel options directly on `DateRange`. The single-value `Date` field uses `datePickerProps`.

| Event | Description | Parameters |
| --- | --- | --- |
| `onPickerValueUpdate` | Request calendar viewport update | `value: Date \| string \| number \| (Date \| string \| number \| null \| undefined)[] \| null \| undefined` |
| `onPickerValueChange` | Viewport request and formatted payload | `value, date(s), formatted text(s)` |
| `onSelectShortcut` | Accepted shortcut object | `shortcut: DateShortcut` |

Use the calendar arrows to change the displayed month. Choose a shortcut and confirm to apply it.

Changing the first weekday rearranges the calendar and keeps the current selection.

<demo src="../example/demos/DateFieldTools.en-US.tsx"></demo>

### Shared field and commit protocol

`Date` / `DateRange` allow manual entry by default; `inputEditable` can disable it. `Time` manual entry is controlled by `inputEditable`. Panels edit a draft and commit on confirmation; cancellation or external closing leaves the value unchanged. Clearing commits an empty value immediately and closes the panel. Date and time ranges display two inputs, retaining a next-day indicator for overnight time ranges.

<demo src="../example/demos/DateFieldProtocol.en-US.tsx"></demo>

### Field and embedded panel

Fields own input and popup state; panels embed directly. `dayStartOfWeek` accepts integer `0` to `6` (Sunday = `0`), with reactive range-calendar updates. Nested Options configure presentation only, not values, formats, bounds or disabled rules.

<demo src="../example/demos/DateEntryBoundary.en-US.tsx"></demo>

### Typed passthrough configuration

Use `DatePopupOptions` from `@maple-design/ui-react/date` for opt-in boundary checking. Published wide prop types and runtime precedence remain unchanged. Visibility, disabled state and owned updates belong to the host. Top-level `popupContainer` wins when defined (including `false`), otherwise the existing nested fallback applies. `Date` / `DateRange` filter owned state, rules and listeners; their interaction/offset settings and mobile `unmountOnClose` are fixed by the renderer.

```ts
import type { DatePopupOptions } from "@maple-design/ui-react/date";
```

<demo src="../example/demos/PopupPlacement.en-US.tsx"></demo>

DST gaps, including half-hour transitions, disable only nonexistent times. New civil selections use the earlier fold occurrence. Existing `Date` / timestamp values preserve their occurrence and hidden milliseconds through zone changes, unchanged confirmation and edits to the opposite endpoint. Strings cannot encode which fold occurrence was intended.

### Copying and editing

Use `openTriggerTarget` to control pointer opening independently. In `icon` mode, clicking, focusing and typing do not automatically open the panel. `inputEditable` still controls editing. The suffix button, explicit keyboard commands and controlled `open` can open it.

Use `popupContainer` to choose where the editor is mounted.

While expanded, the native combobox uses `aria-controls` to identify its own named popup. Closing updates the state and removes the link. `aria-label` and `aria-describedby` reach the native input. Custom `renderSelected` renderers must preserve accessible names, keyboard operation and state associations.

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

## DatePicker {#date-picker}

### Basic Usage

Place the standalone panel on the page and use `renderActions` to replace the bottom controls.

Date selection **panel**. `DatePicker` demos are included on this page; there is no separate `date-picker` documentation route. See the range documentation for [`DateRangePicker`](/en-US/components/date-range/#date-range-picker). Form fields: [`Date`](/en-US/components/date/) / [`DateRange`](/en-US/components/date-range/).

The embedded panel example explicitly sets `disableConfirm={false}`: selecting a date edits the draft; the committed value updates only after confirmation. Changing week start or removing bounds does not commit a value. Restoring bounds does not clear the existing model; an out-of-bounds draft cannot be confirmed until a valid date is selected.

Calendar arrows have localized accessible names: previous/next month in the day panel, year in the month panel, and years in the year list. They use global Locale, allow local `LocaleProvider` overrides, and fall back to the global translation for missing navigation keys. Boundaries still disable navigation; changing the preview does not commit a date.

<demo src="../example/demos/DatePickerExample.en-US.tsx"></demo>

### Month labels

Set panel options directly on `DateRange`. The single-value `Date` field uses `datePickerProps`.

`abbreviation` (boolean, default `true`) controls abbreviated month labels in the calendar month grid. Set it to `false` for full month names from the active Locale. It does not affect weekday labels, headers, wheel columns, or value formats. Range calendars use the top-level option; nested calendar options cannot override it.

<demo src="../example/demos/DateMonthLabels.en-US.tsx"></demo>

### Nested time and wheel views

`pickerProps` uses `DateWheelOptions`: `optionHeight`, `optionCount`, `className`, `style`. It applies to date and time wheels in single/range panels. Generated columns, model, toolbar, field mapping and popup state cannot be overridden. Opening the time tab explicitly displays a clock.

<demo src="../example/demos/DateTimePresentation.en-US.tsx"></demo>

### Responsive calendar panels

Resize the preview container to compare calendar panel layouts at different widths. Panel layout changes preserve the selected date.

<demo src="../example/demos/ResponsiveDatePanels.en-US.tsx"></demo>

### Shortcuts and calendar viewport

Use the calendar arrows to change the displayed month. Choose a shortcut and confirm to apply it.

<demo src="../example/demos/DatePanelTools.en-US.tsx"></demo>

Maple exports `DateShortcut`. A shortcut has `label`, `value` (a value or a lazy callback), optional `format` (input format) and `disabled`. Output uses the panel's `valueFormat`. Hover/focus previews without committing; click uses the same validation and confirmation flow as date selection. `previewShortcut={false}` disables preview, not selection. Pass a nonempty `shortcuts` array to show the lightning button in the action bar. Tap it to open the presets.

`pickerValue` controls the calendar viewport, not selection. `defaultPickerValue` is read only on initialization. A range viewport contains two dates. Navigation emits `onPickerValueUpdate` and `onPickerValueChange(value, dates, texts)`, never `onChange` or `onSelect`. Ignoring a controlled update keeps the previous viewport. `onSelectShortcut(shortcut)` fires only for an accepted shortcut selection. Mobile wheel presentations do not expose calendar month navigation. Fields configure these options through `datePickerProps` and forward the same three events.

### Current highlighting and selection

<demo src="../example/demos/DateCurrentRange.en-US.tsx"></demo>

| Prop | Meaning | Default |
| --- | --- | --- |
| `showCurrent` | Highlight the current day/month/year in calendar presentations; does not select or commit | `true` |
| `showNowButton` | Show Now; hidden for multiple selection, updates the active range endpoint | `true` |

Now uses the panel's `type`, time precision and `valueFormat` and follows `disabled` / `readonly`, `min` / `max` and date/time rules. It only updates the draft. Even with `disableConfirm` enabled, Now and subsequent edits require confirmation; cancelling discards the draft. Date and date-time panels and ranges behave consistently in standalone panels and field editors; ranges update only the active endpoint without swapping. Neither mounting nor changing highlighting writes to the model.

`renderActions` provides `{ confirm, disabled, selectNow, nowDisabled }`. Custom UI must call these protected functions; it must not write directly to the model.

Date and date-time ranges edit only the active endpoint. Neither manual selection nor Now swaps endpoints. Reversed drafts show a red footer message and disable Confirm until corrected; correcting the range still requires explicit confirmation. Cancel discards the draft. Bounds, disabled date/time rules and locked endpoints remain enforced. Time-only ranges retain their next-day behavior.

### Interactive Mode

Standalone panels use `interactiveMode="scroll"` by default and support switching across `scroll`, `page`, `line`, and `picker`.

<demo src="../example/demos/DatePickerCalendar.en-US.tsx"></demo>

### Month Picker

Use `type` prop to change the type of the picker. The default value of `type` is `date`.

<demo src="../example/demos/DatePickerMonth.en-US.tsx"></demo>

### Multiple

Use `multiple` prop to select multiple dates; at this time, `value` is an array.

<demo src="../example/demos/DatePickerMultiple.en-US.tsx"></demo>

### Range

Use `range` prop to select a date range; at this time, `value` is `[startDate, endDate]`.

<demo src="../example/demos/DatePickerRange.en-US.tsx"></demo>

### Date Limit

Use `min` and `max` props to control the minimum and maximum selectable dates, and use `disabledDate` to disable dates that cannot be selected.

Changing `min` or `max` updates the selectable dates immediately. The bound selection keeps its value.

<demo src="../example/demos/DatePickerLimit.en-US.tsx"></demo>

### Date Time

Enable `showTime` for date and time. Both fields and standalone `DatePicker` select interaction through `interactiveMode`:

- `scroll` / `page` / `line`: Calendar view with the expandable time wheel bar when `showTime` is enabled
- `picker`: Top switcher toggles between Y/M/D and hour/minute(/second) wheel columns, preserving the other part of the value

The active button is highlighted. Date-only and time-only panels do not show these buttons. Changing views does not commit a value. Top summaries only display the value and cannot be clicked or focused.

<demo src="../example/demos/DatePickerDateTime.en-US.tsx"></demo>
