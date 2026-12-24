Swipe cell content left/right to reveal actions, commonly for deletion/favorites in lists.

## Basic examples

### Basic Usage

`name` identifies the item in `onOpen`, `onClose`, and `beforeClose` payloads; it does not render text. Put visible content in `children`, such as `<MpCell title="Order title" />`. The example shows the emitted `name` and `position`.

Swipe left to reveal the right-side action.

<demo src="../example/demos/SwipeCellDemo.en-US.tsx"></demo>

## Directions and actions

### Both Sides

<demo src="../example/demos/SwipeCellSides.en-US.tsx"></demo>

## Async closing control

### Before Close

Awaited `beforeClose` hooks show loading feedback and `aria-busy`. Rejection/failure restores interaction; repeated input does not restart the same operation. Ordinary event return Promises do not participate. Guard failure invokes `onGuardError`. `close()` ends waiting and leaves the cell open instead of rejecting its caller. A new gesture can cancel an earlier close request.

<demo src="../example/demos/SwipeCellGuard.en-US.tsx"></demo>

`MpDialog.confirm(...)` resolves with an action. Only `confirm` allows closing; `cancel` and `close` preserve the revealed actions. The basic Remove button demonstrates closing only; implement data deletion in your application.

### Accessibility

- Action buttons should provide visible text or `aria-label`.
- Set `disabled` to disable swipe gestures. Hidden action regions are inert and excluded from the accessibility tree; when closing while focus is in the actions, focus returns to the opener or to the cell container.
- Place a Button outside the cell to call `open("right")`, and handle Escape on a containing element by calling `close()`. The close request still passes through `beforeClose`. Give each action an accessible name.

Keyboard-accessible composition:

```tsx
import { useRef } from "react";
import type { SwipeCellInstance } from "@maple-design/ui-react/swipe-cell";

export default function AccessibleSwipeCell() {
  const cell = useRef<SwipeCellInstance>(null);
  return (
    <div
      onKeyDown={(event) => {
        if (event.key === "Escape") void cell.current?.close();
      }}
    >
      <MpButton onClick={() => cell.current?.open("right")}>Show actions</MpButton>
      <MpSwipeCell ref={cell} right={<MpButton>Archive</MpButton>}>
        <div>Order</div>
      </MpSwipeCell>
    </div>
  );
}
```

## Loading and waiting

### Controlled loading

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Explicit business loading state | `boolean` | `false` |

External `loading` blocks close/switch requests; internal `beforeClose` waiting is merged for display.

Set `loading` explicitly to display feedback. Ordinary event return values do not drive loading. Before hooks retain their documented pending behavior.

<demo src="../example/demos/SwipeCellLoading.en-US.tsx"></demo>

Left and right are physical sides. Widths accept `auto`, finite numbers, or numeric strings in pixels; negative or invalid values resolve to zero. Automatic widths are remeasured before opening and observed while supported. An outside touch requests close; an outside mouse click does not. `onClick` reports `cell`, `left`, or `right`; `outside` is a close reason.
