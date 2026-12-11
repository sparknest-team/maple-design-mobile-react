# Custom popup

```tsx
import { useId, useState } from "react";

export default function DeliveryDetails() {
  const id = useId();
  const [atPointer, setAtPointer] = useState(false);
  return <section>
    <label>
      <input type="checkbox" checked={atPointer} onChange={event => setAtPointer(event.target.checked)} />
      Open at the pointer with a right-click
    </label>
    <MpTrigger key={String(atPointer)} trigger={atPointer ? "contextMenu" : "click"} alignPoint={atPointer}
      placement="bottom-start" popupOffset={atPointer ? 0 : 8}
      renderReference={({ open, bindReference }) => (
        <div>
          <button type="button" {...bindReference({ "aria-expanded": open, "aria-controls": open ? id : undefined })}>
            Delivery details
          </button>
        </div>
      )}
      content={<div id={id} role="group" aria-label="Delivery information"
        style={{ background: "Canvas", color: "CanvasText", padding: 12, border: "1px solid" }}>
        Delivery takes two business days.
      </div>} />
  </section>;
}
```

Import `triggerProps` from the package root or the component subpath. Use `Trigger.setPropsDefaults` to configure defaults. Explicit instance props take precedence.

With the default dismissal settings, when two sibling menus are open, clicking the top menu’s trigger or pressing Enter, Space, ArrowUp or ArrowDown on it closes the previous menu. Keyboard switching applies to triggers with `aria-haspopup="menu"` and leaves text editing alone. If the trigger is in the main document and its popup is in a same-origin iframe, Escape inside the panel returns focus to its trigger. Escape elsewhere in that iframe leaves the panel open.

A controlled focus trigger requests closure once when an outside click also moves focus. If the application keeps the popup open, a later click can request closure again. When using both `hover` and `focus`, users can continue working inside the focused popup after the pointer leaves.

Use `popupStyle` to style the positioning element and `animationName` to name the transition on its inner wrapper. For example, `duration={{ enter: 100, leave: 150 }}` sets the enter and leave times in milliseconds. Reopening during the leave transition preserves the content and cancels the pending `onClosed` callback.

To style a flipped popup, target its positioning element with a selector such as `[trigger-placement="top-start"]`. Server-rendered markup uses the requested placement. After measuring the available space, the browser updates the attribute to the actual placement.

Use `TriggerInstance` to type a trigger ref. A saved `getReference` or `focusReference` method follows the current anchor, including changes to a CSS attribute selector. After unmount, `getReference()` returns `undefined`.
