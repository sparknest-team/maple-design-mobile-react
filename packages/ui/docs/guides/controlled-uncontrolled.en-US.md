This guide explains controlled ownership, uncontrolled defaults, and clear-action values (`emptyValue`) in `@maple-design/ui-react` through concrete state transitions. Input examples start with `editMode="direct"` to isolate value ownership before introducing mobile `editMode="popup"` draft confirmation.

## 1. Separate four distinct questions

| Question | Governing prop & mechanism | Concrete example |
| --- | --- | --- |
| Who owns the current committed value? | Whether `value` (`open` / `checked`) is `!== undefined` | Parent passes `"A"` and rejects `"B"`, so the rendered value stays `"A"` |
| Do you only want an initial mount value? | `defaultValue` (`defaultOpen` / `defaultChecked`) | Mounts with `"Hangzhou"`; subsequent edits to `"Suzhou"` live inside the component |
| What candidate value does clicking Clear propose? | `emptyValue` | Clicking Clear proposes `null`, `""`, or a factory result |
| Does a value count as "empty" in UI & validation? | `emptyValues` and formatting rules | `null` in `Input` renders blank; `"EMPTY"` renders the literal text `EMPTY` |

**"Controlled" means the parent React component owns the source of truth**—it does not mean disabled, read-only, or non-interactive. Whenever a defined `value` (`value !== undefined`) is supplied, the rendered UI strictly reflects the `value` passed on the latest render.

## 2. Uncontrolled: initialize once with `defaultValue`

```tsx
import { useState } from "react";
import { Button } from "@maple-design/ui-react/button";
import { Input } from "@maple-design/ui-react/input";

export function UncontrolledInputDemo() {
  const [seed, setSeed] = useState("Hangzhou");
  const [instanceKey, setInstanceKey] = useState(0);
  const [lastCandidate, setLastCandidate] = useState<string | null>();

  return (
    <div>
      <Input
        key={instanceKey}
        defaultValue={seed}
        editMode="direct"
        onValueChange={(next) => setLastCandidate(next)}
      />
      <p>Seed variable: {seed}</p>
      <p>Last notification: {JSON.stringify(lastCandidate)}</p>
      <Button onClick={() => setSeed("Beijing")}>Mutate defaultValue only</Button>
      <Button onClick={() => setInstanceKey((k) => k + 1)}>Remount with new key</Button>
    </div>
  );
}
```

| Action | Input text | Parent `seed` | Why |
| --- | --- | --- | --- |
| Initial mount | Hangzhou | Hangzhou | Reads initial `defaultValue` into internal state |
| User edits text to "Suzhou" | Suzhou | Hangzhou | Internal state updates; `onValueChange` observes without passing `value` back |
| Click "Mutate defaultValue only" | **Still Suzhou** | Beijing | `defaultValue` is read on mount only and never overwrites user edits |
| Click "Remount with new key" | Beijing | Beijing | Fresh component instance initializes from the new `defaultValue` |

Listening to `onValueChange` without binding `value` is simply observation on an uncontrolled instance. Switch to controlled props whenever parent logic needs to reset, transform, or drive the live value.

## 3. Controlled and accepting updates: parent stores and passes `value`

```tsx
import { useState } from "react";
import { Button } from "@maple-design/ui-react/button";
import { Input } from "@maple-design/ui-react/input";

export function ControlledAcceptDemo() {
  const [text, setText] = useState<string | null>("A");

  return (
    <div>
      <Input value={text} editMode="direct" onValueChange={setText} clearable />
      <p>Parent state: {JSON.stringify(text)}</p>
      <Button onClick={() => setText("C")}>Set to C from parent</Button>
    </div>
  );
}
```

Data flow loop:

```text
Parent state text = "A" → passed via value="A" to Input
User types "B" → Input calls onValueChange("B") with the candidate value
Parent calls setText("B") → re-renders with value="B" → Input displays "B"
```

Note an important ergonomics upgrade over native React `<input>`: whereas native React `<input value={null}>` triggers a console warning, **Maple React's `<Input value={null}>` natively accepts `null` as a defined controlled empty state** and renders an empty string cleanly for seamless JSON API integration.

## 4. Controlled rejection and conditional filtering

Firing `onValueChange` only proposes a candidate value—the parent decides whether to commit, transform, or ignore it:

```tsx
import { useState } from "react";
import { Checkbox } from "@maple-design/ui-react/checkbox";
import { Switch } from "@maple-design/ui-react/switch";

export function ConditionalSwitchDemo() {
  const [enabled, setEnabled] = useState(false);
  const [allowUpdate, setAllowUpdate] = useState(false);
  const [requested, setRequested] = useState<boolean>();

  return (
    <div>
      <Checkbox
        checked={allowUpdate}
        onCheckedChange={(next) => setAllowUpdate(Boolean(next))}
      >
        Allow parent to accept updates
      </Checkbox>
      <Switch
        value={enabled}
        onValueChange={(next) => {
          const boolNext = Boolean(next);
          setRequested(boolNext);
          if (allowUpdate) {
            setEnabled(boolNext);
          }
        }}
      />
      <p>
        Parent value: {String(enabled)} · Last candidate: {String(requested)}
      </p>
    </div>
  );
}
```

Tapping `Switch` while the checkbox is unchecked emits `true` to `onValueChange`, but because `setEnabled` is skipped, `Switch` remains off. Note: use `disabled` or `readonly` when a control should genuinely disallow user interaction (preserving ARIA and focus semantics); rejecting updates is intended for permission guards, confirmation flows, and input normalization.

## 5. Controlled predicate and `emptyValue` interaction

Standard value controls (`Input`, `InputNumber`, `Switch`, `Slider`, `Select`, etc.) determine ownership with:

```ts
const isControlled = props.value !== undefined;
```

Consequently, `""`, `0`, `false`, and `null` **are all defined controlled values**. A component reverts to uncontrolled internal state only if the parent passes `value={undefined}`.

| Clear candidate | Parent handler | `value` on next render | Ownership outcome |
| --- | --- | --- | --- |
| `null` | `setValue(next)` | `null` | **Stays controlled** (renders blank) |
| `""` | `setValue(next)` | `""` | **Stays controlled** (renders blank) |
| `undefined` | `setValue(next)` verbatim | `undefined` | **Drops into uncontrolled mode** (avoid in controlled forms) |
| `undefined` | `setValue(next ?? null)` normalized | `null` | **Stays controlled** (recommended!) |

### Four `emptyValue` forms compared

| JSX prop | Meaning |
| --- | --- |
| Omit `emptyValue` | Use the component's built-in default clear candidate (`""` on `Input`, `undefined` on `InputNumber`) |
| `emptyValue={undefined}` | Identical to omitting `emptyValue`; keeps built-in default |
| `emptyValue={() => undefined}` | Explicitly requests `undefined` on components whose value domain includes `undefined` |
| `emptyValue={null}` | Explicitly requests `null` when the clear button is clicked |

### Recommended pattern: normalize `InputNumber` with `next ?? null`

While clicking the clear icon on `InputNumber` consults `emptyValue`, deleting all digits with Backspace and blurring can still emit `undefined` from numeric parsing. Normalizing with `next ?? null` in the parent handler covers every empty path while keeping `quantity !== undefined` true at all times:

```tsx
import { useState } from "react";
import { InputNumber } from "@maple-design/ui-react/input-number";

export function NormalizedNumberField() {
  const [quantity, setQuantity] = useState<number | null>(12);

  return (
    <InputNumber
      value={quantity}
      emptyValue={null}
      editMode="direct"
      clearable
      onValueChange={(next) => setQuantity(next ?? null)}
    />
  );
}
```

> **Never write `next || null`**: `0 || null` turns valid `0` into `null`. Always use nullish coalescing (`next ?? null`) so `0` stays `0`.

## 6. Independent `value` and `open` controlled models

On mobile overlay fields (`Select`, `Date`, `Time`, `Cascader`, `Popup`), selection state and popup visibility are independent controlled axes:

- **Committed value**: `value` + `onValueChange` (uncontrolled seed: `defaultValue`)
- **Overlay visibility**: `open` + `onOpenChange` (uncontrolled seed: `defaultOpen`)
- **Popup draft (`editMode="popup"`)**: While a mobile bottom sheet is open, scrolling wheels or tapping candidates mutates an isolated **draft**; tapping Confirm commits via `onValueChange`, whereas Cancel or backdrop dismissal discards the draft without touching parent `value`.

```tsx
import { useState } from "react";
import { Select } from "@maple-design/ui-react/select";

export function DualControlledSelect() {
  const [city, setCity] = useState<string | null>("hz");
  const [open, setOpen] = useState(false);

  return (
    <Select
      value={city}
      onValueChange={setCity}
      open={open}
      onOpenChange={setOpen}
      emptyValue={null}
      clearable
      options={[
        { label: "Hangzhou", value: "hz" },
        { label: "Suzhou", value: "sz" },
      ]}
    />
  );
}
```

## 7. Gesture proxies and `beforeClose` guards

A few mobile components maintain transient gesture or async-guard state alongside their committed props:

| Component / Prop | Behavior note |
| --- | --- |
| `Popup` / `Dialog` with `beforeClose` | Close requests await `beforeClose`; returning `false` or a rejected Promise keeps the overlay open |
| `SwipeCell` with `beforeClose` | Action taps await the guard decision and remain swiped open when rejected |
| `FloatingPanel` height | Tracks finger drag offset live during touch gestures before snapping to an anchor |
| `Collapse` active keys | Pass an explicit empty array `value={[]}` to collapse all items rather than `null` |

## 8. Six-step troubleshooting checklist

1. **Identify the exact state axis**: Are you inspecting committed `value`, overlay `open`, or an unconfirmed popup `draft`?
2. **Log the runtime prop**: Verify whether `props.value` actually became `undefined` at runtime (TypeScript `number | null` annotations do not prevent `undefined` at runtime if passed unchecked).
3. **Verify parent writeback**: Confirm `onValueChange` / `onOpenChange` calls your setter and check whether `next ?? null` normalization or a guard branch ran.
4. **Distinguish empty paths**: Did the empty candidate come from the Clear icon, keyboard Backspace, popup Confirm, or `Form` `reset`?
5. **Inspect `emptyValue` form**: Is it omitted, `null`, a string literal, or a `() => undefined` factory?
6. **Check async guards & IME**: Is `beforeClose` holding an overlay open, or is an active IME composition session not yet committed?
