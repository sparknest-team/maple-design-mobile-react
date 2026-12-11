## Basic examples

### Horizontal filters

All panels fill the viewport width below the entire filter bar. The default `popupLayout="full-width"` uses content height, capped by the remaining visible height; `popupLayout="full"` fills all remaining visible height.

<demo src="../example/demos/NavMenuDemo.en-US.tsx"></demo>

## Layout and arrangement

### Long content and fixed actions

Long lists scroll inside the available panel height. A full panel keeps its actions visible while its body scrolls independently, with background scrolling locked.

<demo src="../example/demos/LongFilterPanel.en-US.tsx"></demo>

## Data and state control

### Controlled state and disabled entries

<demo src="../example/demos/ControlledOrderFilters.en-US.tsx"></demo>

## Interaction and control

### Panel state and closing

<demo src="../example/demos/OrderFilterPanelState.en-US.tsx"></demo>

## Additional examples

### Separate entry and option state

Choose a delivery method inside the custom panel, then close the same panel without applying. The root entry and selected delivery method are controlled independently.

<demo src="../example/demos/NavMenuBusinessSelection.en-US.tsx"></demo>
