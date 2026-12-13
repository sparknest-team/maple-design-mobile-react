## API

Import `Date`, `DatePicker`, and their types (`DateProps`, `DatePickerProps`, `DateInstance`) from `@maple-design/ui-react/date`. Import `@maple-design/ui-react/date/style` for component styles.

Supplying the `value` prop on the field opts into controlled mode even when its value is `undefined`; omit `value` and pass `defaultValue` for uncontrolled usage. When `showTime` is enabled, changing only the date in the calendar or wheel preserves the existing hours, minutes, seconds, and milliseconds.

### Date Props

In direct mode, disabling an ancestor native `fieldset` closes the calendar popup and discards active calendar or typed drafts; controls inside the first `legend` follow the native HTML exception. Use `Date.setPropsDefaults()` to configure global defaults for `Date` and its hosted calendar (such as `defaultPickerValue` and `showNowButton`), with direct component props taking precedence.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled date value (`Date`, timestamp, formatted string, or array). |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled date value. |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | Calendar selection granularity. |
| `showTime` | `boolean` | `false` | Enables time-of-day selection alongside the date. |
| `range` | `boolean` | `false` | Enables range selection on `Date`. |
| `multiple` | `boolean` | `false` | Enables multiple date selection. |
| `format` | `string \| ((date: Date) => string)` | - | Display and typed-input format pattern or formatter. |
| `valueFormat` | `string` | - | Serialization pattern for emitted model values. |
| `timeZone` | `string` | - | IANA time zone identifier. `Date` objects and timestamps represent exact instants, whereas strings represent wall time in the chosen zone; nonexistent DST-gap times are rejected and ambiguous repeated times resolve to the earlier occurrence. |
| `min` | `string \| number \| Date` | - | Minimum selectable date/time bound. |
| `max` | `string \| number \| Date` | - | Maximum selectable date/time bound. |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | Predicate disabling individual calendar dates; receives the active endpoint. |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | Callback disabling specific hours, minutes, or seconds. |
| `editMode` | `"direct" \| "popup"` | `"popup"` | Editing mode (`"direct"` inline field + anchored popup or `"popup"` mobile modal editor). |
| `panelType` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendar"` | Hosted panel presentation (calendar or wheel). |
| `interactiveMode` | `"page" \| "scroll" \| "line"` | `"page"` | Day-precision calendar layout (`"page"` paged months, `"scroll"` scrolling months, or `"line"` single week), also available with `showTime`. |
| `useVirtualScroll` | `boolean` | `true` | Enables virtualized month scrolling when `interactiveMode="scroll"`. |
| `open` | `boolean` | - | Controlled visibility of the hosted editor/popup. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `openTriggerTarget` | `"field" \| "icon"` | `"field"` | Opens the picker from the whole field or only the trailing icon. |
| `inputEditable` | `boolean` | `true` | Allows direct text typing when `editMode="direct"`. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container; takes precedence over `popupProps` (including `false` for inline mounting). On short viewports, direct popups scroll the panel body while keeping footer actions visible. |
| `popupProps` | `DatePopupOptions` | - | Appearance and positioning options for the direct popup (configure `open` and callbacks on `Date` itself). |
| `datePickerProps` | `DatePickerOptions` | - | Appearance, wheel, shortcut, and viewport options forwarded to the hosted panel. |
| `beforeCommit` | `CommitGuard<DateSelection>` | - | Guard for explicit editor saves receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. |
| `clearable` | `boolean` | `true` | Enables the clear button. |
| `emptyValue` | `DateEmptyValue` | - | Value written when clearing; in direct mode, clearing is cancelled if an empty-value factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. |
| `emptyValues` | `readonly unknown[]` | - | Values treated as empty. |
| `disabled` | `boolean \| boolean[]` | - | Disables edits on the field or per endpoint. |
| `readOnly` | `boolean` | - | Makes the field read-only. |
| `readPretty` | `boolean` | - | Switches to formatted read-pretty presentation. |
| `emptyText` | `string` | - | Fallback text displayed in `readPretty` mode when empty. |
| `placeholder` | `string` | - | Placeholder text. |
| `separator` | `string` | `", "` | Separator between multiple or range text segments. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Size applied to both the direct field and deferred popup trigger. |
| `variant` | `"filled" \| "outline" \| "standard"` | `"standard"` | Visual variant for the direct field. |
| `hint` | `boolean` | `false` | Enables floating hint presentation on the direct field. |
| `error` | `boolean` | - | Displays error styling on the direct field. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `loading` | `boolean` | `false` | Displays loading feedback while keeping the editor trigger interactive. |
| `loadingMode` | `"default" \| "line"` | `"default"` | Loading indicator style. |

### Date Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderSelected` | `() => ReactNode` | Custom renderer for the selected value summary inside the field. |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | Custom trailing trigger icon renderer. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `prefix` | `ReactNode` | Leading adornment on the direct field. |
| `suffix` | `ReactNode` | Trailing adornment on the direct field. |

### Date Event Callbacks

Cancelling the popup editor discards trailing queued date-selection, shortcut, and calendar-navigation events. When committing typed input, synchronously replacing the controlled value or unmounting the field inside `onSelect` cancels that pending commit.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed model value updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed value changes, along with parsed `Date` objects and formatted strings. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when a draft selection or typed candidate is chosen. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the editor requests to open or close. |
| `onClear` | `() => void` | Fired when the field is cleared. |

### Date Instance Methods

Access `DateInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the field or range endpoint (`0` for start, `1` for end). |
| `blur` | `() => void` | Removes focus from the field. |

### DatePicker Props

Month pages, scrolling months, and the week line support arrow-key focus navigation that skips disabled dates, plus `Home` and `End` within the current row (moving focus alone does not alter selection). Configure standalone defaults via `DatePicker.setPropsDefaults()`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `DateSelection` | - | Controlled selection value. |
| `defaultValue` | `DateSelection` | - | Initial uncontrolled selection value. |
| `disableConfirm` | `boolean` | `true` | Commits valid selections immediately when `true`; pass `false` for explicit confirmation (if `onSelect` synchronously replaces the controlled value or switches to explicit confirmation, the original proposal does not auto-commit). |
| `type` | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` | Selection granularity. |
| `showTime` | `boolean` | `false` | Enables time selection. |
| `format` | `string \| ((date: Date) => string)` | - | Display format string or formatter. |
| `valueFormat` | `string` | - | Output serialization format string. |
| `timeZone` | `string` | - | IANA time zone identifier. |
| `presentation` | `"calendarPicker" \| "calendar" \| "picker"` | `"calendarPicker"` | Standalone panel layout mode. |
| `interactiveMode` | `"page" \| "scroll" \| "line"` | `"page"` | Day-precision calendar view mode. |
| `useVirtualScroll` | `boolean` | `true` | Virtualizes scrolling months when `interactiveMode="scroll"`. |
| `dateFields` | `readonly DatePickerField[]` | - | Visible date wheel columns. |
| `timeFields` | `readonly TimePickerField[]` | - | Visible time wheel columns. |
| `pickerProps` | `Partial<PickerProps>` | - | Sizing and column options forwarded to the underlying wheel `Picker`. |
| `min` | `string \| number \| Date` | - | Minimum selectable date/time. |
| `max` | `string \| number \| Date` | - | Maximum selectable date/time. |
| `disabledDate` | `(date: Date, endpoint?: 0 \| 1) => boolean` | - | Predicate disabling calendar dates. |
| `disabledTime` | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - | Callback disabling specific time values. |
| `pickerValue` | `DateSelection` | - | Controlled visible calendar viewport page. |
| `defaultPickerValue` | `DateSelection` | - | Initial uncontrolled calendar viewport page (repeated arrow clicks advance from the latest uncontrolled viewport). |
| `shortcuts` | `readonly DateShortcut[]` | `[]` | Quick-select date shortcuts. |
| `shortcutsPosition` | `DateShortcutsPosition` | `"bottom"` | Placement of the shortcut bar. |
| `previewShortcut` | `boolean` | `true` | Previews shortcut dates on hover/focus. |
| `dayStartOfWeek` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` | First weekday (`0` for Sunday through `6` for Saturday). |
| `showCurrent` | `boolean` | `true` | Highlights the current date ("today") marker. |
| `showNowButton` | `boolean` | `true` | Renders the quick "Now / Today" action button. |
| `disabled` | `boolean \| boolean[]` | - | Disables panel interaction. |
| `readonly` | `boolean` | `false` | Makes the panel read-only. |
| `elevation` | `boolean \| number` | `false` | Shadow elevation level. |

### DatePicker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered above the footer actions. |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | Custom footer action bar renderer. |
| `renderDate` | `(cell: CalendarCell) => ReactNode` | Custom day cell renderer. |
| `renderMonth` | `(cell: CalendarCell) => ReactNode` | Custom month cell renderer. |
| `renderYear` | `(cell: CalendarCell) => ReactNode` | Custom year cell renderer. |

### DatePicker Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed value updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed value changes. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on draft selection; unmounting the picker synchronously inside `onSelect` cancels the uncommitted selection. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when a valid selection is confirmed. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Fired first during viewport navigation with the proposed viewport date. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on viewport navigation with parsed dates and display text. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fired when a valid shortcut is selected. |

### DatePicker Ref

`ref` forwards to the root native `HTMLDivElement` of `DatePicker`.
