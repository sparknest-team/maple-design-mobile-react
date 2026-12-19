## Switch API

Import `Switch`, `SwitchProps`, `SwitchValue`, `SwitchInstance` and `SwitchBeforeChange` from `@maple-design/ui-react/switch`. The component stylesheet is `@maple-design/ui-react/switch/style`.

### Props

Calling `event.preventDefault()` inside `onClick` cancels the state change for pointer, Enter and Space activation, and a cancelled activation does not invoke `beforeChange`. While an IME is composing text, Enter and Space are left to the input method. Content rendered through a `Portal` outside the switch button DOM owns independent click, keyboard and focus events without toggling the switch. Name an icon-only switch with an associated `<label>` or `aria-label`. In deferred popup editing (`editMode="popup"`), consecutive interactions in an open editor each operate on the latest draft, and cancelling discards queued click and keyboard events.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SwitchValue \| null` | `undefined` | Controlled switch state value (`string \| number \| boolean`). |
| `defaultValue` | `SwitchValue` | `undefined` | Initial state value in uncontrolled mode (defaults to `uncheckedValue`). |
| `checkedValue` | `SwitchValue` | `true` | Value representing the checked state. |
| `uncheckedValue` | `SwitchValue` | `false` | Value representing the unchecked state. |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Track and handle corner shape. |
| `variant` | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` | Track and handle visual variant. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Switch size scale. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color when checked; preserves default look when omitted. |
| `ripple` | `boolean` | `true` | Enables press ripple feedback. |
| `handleElevation` | `boolean \| number` | `true` | Handle shadow elevation (`true` maps to level `2`; numbers clamp to `0–24`). |
| `checkedColor` | `string` | - | Track color when checked. |
| `uncheckedColor` | `string` | - | Track color when unchecked. |
| `loadingColor` | `string` | - | Color of the handle loading spinner. |
| `disabled` | `boolean` | `undefined` | Disables activation and focus. |
| `readOnly` | `boolean` | `undefined` | Allows focus and `onClick` notifications while blocking value changes. |
| `loading` | `boolean` | `false` | Displays a spinner in the handle (replacing handle icons) and blocks activation. |
| `beforeChange` | `SwitchBeforeChange` | - | Guard receiving `({ value, previousValue }, done, { signal, event })`; return a boolean or Promise, or call `done`. `false` or rejection cancels the toggle, and repeat activations are blocked while pending. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Direct inline switch or deferred popup editing mode. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the deferred popup editor. |
| `beforeCommit` | `FormBeforeFieldCommit` | - | Validation guard run before confirming a deferred edit. |
| `clearable` | `boolean` | `false` | Allows clearing the value in field / popup presentation. |
| `emptyValue` | `SwitchValue \| null \| (() => SwitchValue \| null)` | `undefined` | Value published when cleared. |
| `emptyValues` | `readonly unknown[]` | - | Custom values treated as empty. |
| `readPretty` | `boolean` | `undefined` | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Placeholder text for empty values in read-pretty mode. |

### Render Props

Track text is hidden in the `'line'` variant and `'sm'` size, and `loading` replaces the handle icon.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `checkedText` | `ReactNode` | Content displayed on the track when checked. |
| `uncheckedText` | `ReactNode` | Content displayed on the track when unchecked. |
| `checkedIcon` | `ReactNode` | Icon displayed inside the handle when checked. |
| `uncheckedIcon` | `ReactNode` | Icon displayed inside the handle when unchecked. |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | Customizes the `readPretty` view. |

### Event Callbacks

An allowed pointer or keyboard activation notifies `onClick` first; once accepted, `onValueChange` runs followed by `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | Invoked first on click, Enter or Space; call `event.preventDefault()` to cancel toggling. |
| `onValueChange` | `(value: SwitchValue \| null) => void` | Invoked first when the toggled value is accepted. |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | Invoked after `onValueChange` with the accepted value and originating native event. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | Fired when the switch button gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | Fired when the switch button loses focus. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |

### Ref

`ref` (typed as `SwitchInstance`) points to the native `HTMLButtonElement` in direct mode, or to the mounted inner switch button inside the deferred popup editor.
