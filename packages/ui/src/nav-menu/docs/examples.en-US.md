NavMenu provides horizontal filter entries with key/label options, independent selection, title fallback, render props and controlled open state.

## Basic examples

### Horizontal filters

<demo src="../example/demos/NavMenuDemo.en-US.tsx"></demo>

All panels fill the viewport width below the entire filter bar. The default `popupLayout="full-width"` uses content height, capped by the remaining visible height. `popupLayout="full"` fills all remaining visible height. Custom content owns draft, apply/reset actions and sticky footer layout. Input keyboard and viewport changes update the available region.

## Layout and arrangement

### Long content and fixed actions

Long lists scroll inside the available panel height. A full panel keeps its actions visible while its body scrolls independently, with background scrolling locked.

<demo src="../example/demos/LongFilterPanel.en-US.tsx"></demo>

## Data and state control

### Controlled state and disabled entries

An initially open menu item renders its panel on the server, both inside a menu and on its own. The trigger references the rendered panel with `aria-controls`. Set `popupContainer={false}` to include the inline panel directly in server-rendered HTML.

<demo src="../example/demos/ControlledOrderFilters.en-US.tsx"></demo>

## Interaction and control

### Panel state and closing

<demo src="../example/demos/OrderFilterPanelState.en-US.tsx"></demo>

### Cross-platform contract

When using `renderContent`, the custom panel takes its accessible name from the entry. Set `aria-label` or `aria-labelledby` on the entry when needed. Ensure custom entries have a meaningful name.

Both libraries create panel content on first open and retain it when closed or switched, including local drafts and expanded branches. With `unmountOnClose`, content is destroyed after the closing transition and recreated on the next open; the Item's own selected value remains intact. Applications own draft submission, resets and filter application.

Root `close()` requests closing Item panels and restores entry focus without changing selected values, `activeItem` or desktop tree `expandedKeys`. Controlled `open` values remain authoritative when closure is rejected. When `open` is true, adding `renderContent` or supplying options opens the panel. Removing `renderContent` shows the options list if populated and closes the panel if empty. Activity suspension hides panels and requests closure; controlled state remains authoritative on activation.

Item values, open state, events, render contexts and `select/close/setOpen` methods share the same contract. Both roots expose `close/resize/setActiveItem`. Names must be unique within the menu; changing a name releases the previous one. Batched swaps and insertions validate the final rendered names. Vertical options expand enabled ancestors of the selected value on initialization and value/options updates. Users can still collapse branches manually.

| Capability | Cedar | Maple |
| --- | --- | --- |
| Root menu | options tree or Item entries; vertical by default | Item filter bar only; horizontal by default |
| popupLayout | dropdown (default) / full-width / full-height / full | full-width (default) / full |
| Panel origin | Individual entry bottom | Entire filter bar bottom; standalone Item uses its own bottom |
| Trigger and placement | trigger / placement | Click to open downward |
| Backdrop and scrolling | Non-modal; background scroll remains available | Root overlay / overlayClosable / lockScroll / escToClose / zIndex |
| Theme | theme override | Global theme; no theme prop |
| Tree-only methods | showOption / scrollTo / setCollapsed | — |

Each library types `NavMenuItemProps['popupLayout']` with its supported values. Maple's `NavMenuProps['mode']` is horizontal only; `optionsMode` supports both orientations. Entry `children` replaces the entry's inner content. Maple renders it inside a native button: use non-interactive text/icons and place forms and action buttons in `renderContent`.
