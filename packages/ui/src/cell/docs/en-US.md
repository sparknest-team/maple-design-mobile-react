# Cell

A clickable cell exposes a keyboard action for its main content. Enter and Space activate it by default. The example can cancel Enter through onKeyDown. The trailing pin button stops propagation so pinning and opening details are independent.

```tsx
import { useState } from "react";

export default function AddressCell() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [spaceOnly, setSpaceOnly] = useState(false);
  return (
    <div>
      <MpCheckbox
        checked={spaceOnly}
        onValueChange={(next) => setSpaceOnly(next === true)}
      >
        Use Space for keyboard activation
      </MpCheckbox>
      <MpCell
        title="Delivery address"
        description="North entrance"
        clickable
        ripple
        border
        borderOffset={16}
        actionAriaLabel="View delivery address"
        onKeyDown={(event) => {
          if (spaceOnly && event.key === "Enter") event.preventDefault();
        }}
        onClick={() => setOpen((value) => !value)}
        extra={
          <MpButton
            size="sm"
            status={pinned ? "primary" : "default"}
            variant={pinned ? "tonal" : "outline"}
            aria-pressed={pinned}
            onKeyDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              setPinned((value) => !value);
            }}
          >
            Pin address
          </MpButton>
        }
      />
      <MpCell title="Scheduled delivery" description="Weekdays, 9:00–18:00" />
      {open && <p>Use the north entrance for deliveries.</p>}
    </div>
  );
}
```

| Prop | Behavior |
| --- | --- |
| `clickable`, `ripple` | Ripple enables the main action by default. Set `clickable={false}` to keep the ripple while disabling the keyboard action. |
| `actionAriaLabel` | Names the internal action, with the root's `aria-label` as a fallback. A root with `role="button"` owns the keyboard action. Supply `tabIndex={0}` to put that root in the tab order. |
| `border`, `borderOffset` | Show a bottom separator and set both insets. Numbers use pixels, and strings can specify CSS lengths. |
| `icon`, `iconContent` | Resolve a named icon through IconProvider, or supply custom content through iconContent. |
| `children`, `descriptionContent`, `extra` | Replace the title, replace the description, or add a separate trailing control. Use titleClass, descriptionClass, extraClass and iconClass for the corresponding wrappers. |
