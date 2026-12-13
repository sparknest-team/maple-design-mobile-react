## API

Import `DateRange`, `DateRangePicker`, and their types (`DateRangeProps`, `DateRangePickerProps`, `DateRangeInstance`) from `@maple-design/ui-react/date-range`. Import `@maple-design/ui-react/date-range/style` for component styles.

Supplying the `value` prop on the field opts into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for uncontrolled usage.

When `rangeGrouping="endpoint"` is combined with `showTime`, an empty endpoint displays "Select start" or "Select end" and reveals the active endpoint's time button once a date is chosen. In `part` mode with `showTime`, the calendar footer displays both start and end times (or "SELECT TIME" when none is set), while the time view footer displays the selected dates and returns to the calendar with the draft preserved. In popup mode, an end instant earlier than the start displays an error above the footer until corrected.

Editing one endpoint preserves the other unmodified `Date` or timestamp endpoint down to its exact millisecond and repeated-hour DST offset (both in the system time zone and an explicit `timeZone`). Picking another time within the same repeated hour preserves that endpoint's offset, and clicking an endpoint's current date again retains its original instant and milliseconds. Changing only the date keeps existing hours, minutes, seconds, and milliseconds; if a DST spring-forward gap skips that wall time on the new date, the draft remains unchanged.

### DateRange Props

Disabling an ancestor native `fieldset` closes the popup editor and removes both endpoints from sequential `Tab` navigation; in direct mode it also closes the calendar and discards active calendar or typed drafts (controls inside the first `legend` follow the native HTML exception).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled date range tuple. |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled date range tuple. |
| `rangeGrouping` | `"part" \| "endpoint"` | `"part"` | Organizes range editing by logical part (dates vs. times, `"part"`) or by start/end endpoint (`"endpoint"`). |
| `exchangeTime` | `boolean` | - | Whether auto-swapped reversed endpoints also swap their time components. |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | Range selection granularity. |
| `showTime` | `boolean` | `false` | Enables time-of-day selection. |
| `format` | `string \| ((date: Date) => string)` | - | Display and typed-input format pattern or formatter. |
| `valueFormat` | `string` | - | Output serialization pattern for emitted model values. |
| `timeZone` | `string` | - | IANA time zone identifier. |
| `min` | `string \| number \| Date` | - | Minimum selectable date/time bound. |
| `max` | `string \| number \| Date` | - | Maximum selectable date/time bound. |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | Predicate disabling specific dates for the active endpoint. |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | Callback disabling specific times for the active endpoint. |
| `editMode` | `"direct" \| "popup"` | `"popup"` | Editing mode (`"direct"` inline inputs + anchored popup or `"popup"` modal editor). |
| `panelType` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendar"` | Hosted range panel presentation (calendar or wheel). |
| `open` | `boolean` | - | Controlled visibility of the hosted editor/popup. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | Opens the picker from the field body or only the trailing icon. |
| `inputEditable` | `boolean` | `true` | Allows direct text typing when `editMode="direct"`. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container (top-level takes precedence, including `false` for inline mounting; on short viewports direct popups scroll the panel body while keeping actions visible). |
| `popupProps` | `DateRangePopupOptions` | - | Appearance and positioning options for the direct popup. |
| `dateRangePickerProps` | `DateRangePickerOptions` | - | Appearance, wheel, shortcut, and viewport options forwarded to the hosted range panel. |
| `datePickerProps` | `DateRangeCalendarOptions` | - | Calendar appearance overrides for the hosted panel. |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | Guard for explicit editor saves receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. |
| `clearable` | `boolean` | `true` | Enables the clear control. |
| `emptyValue` | `DateEmptyValue` | - | Value written when clearing; direct clearing is cancelled if an empty-value factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `disabled` | `boolean \| boolean[]` | - | Disables the entire field or individual `[start, end]` endpoints. |
| `readOnly` | `boolean` | - | Makes the field read-only. |
| `readPretty` | `boolean` | - | Switches to formatted read-pretty display. |
| `emptyText` | `string` | - | Fallback text displayed in `readPretty` mode when empty. |
| `placeholder` | `string \| readonly string[]` | - | Shared placeholder or `[startPlaceholder, endPlaceholder]` tuple. |
| `separator` | `string` | `" ~ "` | Text separator between start and end values. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Size applied to the field and deferred popup trigger. |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | Visual variant of the direct field. |
| `hint` | `boolean` | `false` | Enables floating hint styling on the direct field. |
| `error` | `boolean` | - | Displays error styling on the direct field. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `loading` | `boolean` | `false` | Displays loading feedback while keeping the editor trigger interactive. |
| `loadingMode` | `"default" \| "line"` | `"default"` | Loading indicator style. |

### DateRange Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderSeparator` | `() => ReactNode` | Custom separator renderer between start and end inputs, taking precedence over `separator`. |
| `renderSelected` | `() => ReactNode` | Custom renderer for the selected range summary inside the field. |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | Custom trailing trigger icon renderer. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `prefix` | `ReactNode` | Leading adornment on the direct field. |
| `suffix` | `ReactNode` | Trailing adornment on the direct field. |

### DateRange Event Callbacks

Cancelling the editor or disabling an ancestor native `fieldset` discards trailing queued date-selection, shortcut, calendar-navigation, endpoint-switch, and date/time view-switch events. When committing typed input, synchronously replacing the controlled value or unmounting the field inside `onSelect` cancels that pending commit.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed range model updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed range value changes. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on draft range selection updates. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the editor requests to open or close. |
| `onClear` | `() => void` | Fired when the range field is cleared. |

### DateRange Instance Methods

Access `DateRangeInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the range endpoint (`0` for start, `1` for end). |
| `blur` | `() => void` | Removes focus from the active endpoint. |

### DateRangePicker Props

With `"part"` grouping, successive week or quarter clicks populate the start and end of the same draft even when React batches both clicks into a single update. Half-hour quick choices validate each candidate instant against millisecond bounds for the active endpoint. Month pages, scrolling months, and the week line support arrow-key focus movement skipping disabled dates, plus `Home` and `End` within the current row without altering selection.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled date range tuple. |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled date range tuple. |
| `rangeGrouping` | `"part" \| "endpoint"` | `"part"` | Range editing flow grouping. |
| `exchangeTime` | `boolean` | - | Whether swapped endpoints exchange time values as well. |
| `disableConfirm` | `boolean` | `true` | Commits valid completed ranges immediately when `true`; pass `false` for explicit confirmation (if `onSelect` synchronously replaces the controlled value or enables confirmation, the original proposal does not auto-commit). |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | Selection granularity. |
| `showTime` | `boolean` | `false` | Enables time-of-day selection. |
| `format` | `string \| ((date: Date) => string)` | - | Display format string or formatter. |
| `valueFormat` | `string` | - | Output serialization format string. |
| `timeZone` | `string` | - | IANA time zone identifier. |
| `presentation` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendarPicker"` | Standalone range panel presentation mode. |
| `interactiveMode` | `"page" \| "scroll" \| "line"` | `"page"` | Day-precision calendar view mode. |
| `useVirtualScroll` | `boolean` | `true` | Virtualizes scrolling months when `interactiveMode="scroll"`. |
| `dateFields` | `readonly DatePickerField[]` | - | Visible date wheel columns. |
| `timeFields` | `readonly TimePickerField[]` | - | Visible time wheel columns. |
| `pickerProps` | `Partial<PickerProps>` | - | Options forwarded to the underlying wheel `Picker`. |
| `min` | `string \| number \| Date` | - | Minimum selectable bound (down to milliseconds). |
| `max` | `string \| number \| Date` | - | Maximum selectable bound (down to milliseconds). |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | Predicate disabling specific dates. |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | Callback disabling specific times. |
| `pickerValue` | `DateSelection` | - | Controlled visible calendar viewport page. |
| `defaultPickerValue` | `DateSelection` | - | Initial uncontrolled calendar viewport page. |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | Range shortcuts; function values re-evaluate on click, invalid results preserve the current preview and draft, and valid choices wait for confirmation when required. Built-in "Today" and "This week" start at midnight in `timeZone`, with "This week" honoring `dayStartOfWeek`. |
| `previewShortcut` | `boolean` | `true` | Previews shortcut ranges on hover/focus. |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | First weekday (`0` for Sunday). |
| `showCurrent` | `boolean` | `true` | Highlights the current day marker. |
| `disabled` | `boolean \| boolean[]` | - | Disables the panel or individual endpoints. |
| `readonly` | `boolean` | `false` | Makes the panel read-only. |

### DateRangePicker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered above the footer actions. |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | Custom footer action bar renderer. |

### DateRangePicker Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed range model updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed range value changes. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on draft range updates. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when a valid range is confirmed. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Fired first during viewport navigation with the proposed viewport date. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on viewport navigation with parsed dates and display text. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fired when a valid shortcut is selected. |

### DateRangePicker Ref

`ref` forwards to the root native `HTMLDivElement` of `DateRangePicker`.
