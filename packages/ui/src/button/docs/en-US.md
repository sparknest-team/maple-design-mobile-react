# Button

[React API reference](./api.en-US.md)

[Examples by section](./examples.en-US.md)

- [Full-width button](../example/block.en-US.tsx)
- [Group inheritance and overrides](../example/group-inheritance.en-US.tsx)
- [Loading animations, layouts and sizes](../example/loading-gallery.en-US.tsx)

[Disabled and loading links](../example/disabled.en-US.tsx)

Button and ButtonGroup default to the outline variant. A busy link loses its destination and a busy native button is disabled.

Import `Button`, `ButtonGroup`, `buttonProps` and `buttonGroupProps` from the package root or the `/button` subpath. `Button.Group` is the same component as `ButtonGroup`. Call `Button.setPropsDefaults({ round: true })` to configure round buttons and pass `round={false}` to override an individual button. Pass `{ round: undefined }` to restore the original default.

```tsx
import { useState } from "react";

export default function ButtonExample() {
  const [saved, setSaved] = useState(false);

  return (
    <MpButton.Group size="md">
      <MpButton status="primary" onClick={() => setSaved(true)}>
        {saved ? "Saved" : "Save"}
      </MpButton>
      <MpButton component="a" href="https://react.dev/reference/react-dom/components/button">Help</MpButton>
    </MpButton.Group>
  );
}
```

## Form submission and reset

For a toolbar outside the form, set the button’s `form` attribute to the form’s `id`. A submit button runs that form’s native validation. Reading `new FormData(form, submitter)` includes the submit button’s `name` and `value`. A reset button restores the initial values of uncontrolled fields in the associated form.

```tsx
import { useState } from "react";

export default function HandoverForm() {
  const [location, setLocation] = useState("Receiving dock");
  const [submitted, setSubmitted] = useState("");
  const [previewStatus, setPreviewStatus] = useState("");
  return <form onSubmit={event => { event.preventDefault(); setSubmitted(location); }}
    onReset={event => { event.preventDefault(); setLocation("Receiving dock"); setSubmitted(""); }}>
    <MpInput aria-label="Handover location" value={location} onChange={value => setLocation(value ?? "")} />
    <MpButton htmlType="submit">Submit location</MpButton>
    <MpButton htmlType="reset">Reset location</MpButton>
    <MpButton focusable={false}>Skip keyboard focus</MpButton>
    <MpButton onFocus={() => setPreviewStatus("Preview focused")} onBlur={() => setPreviewStatus("Preview lost focus")}
      onClick={() => setPreviewStatus("Preview activated")}>Preview location</MpButton>
    <output aria-live="polite">{submitted && `Submitted location · ${submitted}`}</output>
    <output aria-live="polite">{previewStatus}</output>
  </form>;
}
```

The group ref points to the native div. Read `ref.current?.buttonGroupProvider` for the current read-only group settings, including size, variant, colors, disabled state, orientation and elevation. A reference saved from this property reflects later changes to the same group.

Choose from `default`, `standard`, `text`, `outline`, and `tonal`. The default appearance is `outline`. Choose a variant, size, and background to compare all eight semantic statuses. [Compare button statuses](../example/variants.en-US.tsx)

When a menu or input is rendered outside the button through a portal, typing in it leaves the button’s shortcuts idle. The button’s `onKeyDown`, `onKeyUp`, and their capture handlers receive keystrokes from the button and its DOM descendants. Enter activates an action in the external menu. Click, pointer-down, touch-start, focus and blur capture handlers on the trigger observe interactions within its own DOM.

## Button and input sizes

```tsx
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return <section aria-label="Button and input sizes" style={{ display: "grid", gap: 16 }}>
    {sizes.map(size => <div key={size} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <span>{size}</span>
      <MpInput size={size} aria-label={`Keyword ${size}`} placeholder="Keyword" style={{ width: 140 }} />
      <MpButton size={size}>Button</MpButton>
      <MpButton size={size} icon={<MIconSearch />}>Search</MpButton>
    </div>)}
    <MpButton block>Full width</MpButton>
  </section>;
}
```

## Group content

```tsx
import { useState } from "react";

export default function GroupContent() {
  const [stacked, setStacked] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [loading, setLoading] = useState(false);

  return <section style={{ display: "grid", justifyItems: "start", gap: 16 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <label><input type="checkbox" checked={stacked} onChange={event => setStacked(event.target.checked)} />Stack icons above labels</label>
      <label><input type="checkbox" checked={vertical} onChange={event => setVertical(event.target.checked)} />Vertical group</label>
      <label><input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />Load save action</label>
    </div>
    <MpButton.Group aria-label="Save or cancel" status="primary" stacked={stacked} vertical={vertical}>
      <MpButton icon={<MIconCheck />} loading={loading}>Save</MpButton>
      <MpButton icon={<MIconClose />}>Cancel</MpButton>
    </MpButton.Group>
  </section>;
}
```

## Ripple and elevation

```tsx
import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return <section style={{ display: "grid", justifyItems: "start", gap: 16 }}>
    <label><input type="checkbox" checked={ripple} onChange={event => setRipple(event.target.checked)} />Ripple feedback</label>
    <label>Elevation <input type="range" min={0} max={24} value={elevation}
      onChange={event => setElevation(event.target.valueAsNumber)} /> <output>{elevation}</output></label>
    <MpButton variant="default" ripple={ripple} elevation={elevation}>Click to compare feedback</MpButton>
  </section>;
}
```
