# ActionSheet

Use `ActionSheet` for a declarative sheet and `showActionSheet(options)` for a sheet managed by the service. The service mounts to `document.body`. The component uses the surrounding configuration and its `popupContainer`.

## Open state and dismissal

Use `open` and `onOpenChange` for controlled state or initialize an uncontrolled sheet with `defaultOpen`. Actions are native buttons, and disabled actions cannot be selected. Set `closeOnClickAction={false}` to keep the sheet open after a selection. Use `title` for the accessible dialog name, or supply `aria-label` or `aria-labelledby`.

The `beforeClose({ reason }, done, { signal, event })` guard can return a boolean, return a promise, or complete through `done`. A rejected close retains the sheet. `onCloseError(error, reason)` reports a thrown error or rejected promise. Set `swipeToClose` to enable a downward drag from the title. `swipeThreshold` defaults to 40 CSS pixels.

## Service result

The service promise resolves with the first selected action or `"close"` on dismissal. Selection and closing settle separately. A selection can resolve the promise while the close guard keeps the sheet present. Call `showActionSheet.close()` to request closing the active sheet through the guard. Opening another service sheet replaces the current sheet. Set or reset options with `showActionSheet.setDefaultOptions()` and `showActionSheet.resetDefaultOptions()`.

```ts
import { ActionSheet, showActionSheet, type ActionSheetProps, type ActionSheetOptions, type ActionSheetItem } from "@maple-design/ui-react/action-sheet";
```
