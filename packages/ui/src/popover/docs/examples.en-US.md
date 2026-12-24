Shows structured, interactive content after the reference is clicked. Use Tooltip for a short, non-interactive description.

## Basic examples

### Basic usage

Set theme variables on the container that receives the popup.

<demo src="../example/demos/PopoverBasics.en-US.tsx"></demo>

## Content and presentation

### Placement, offset and width

Open popovers one at a time to compare placement, offsets and trigger-width fitting.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Content defaults to inline-start alignment and popovers inherit source direction. Logical start/end follow reading direction; explicit left/right placements remain physical.

<demo src="../example/demos/PopoverPositioning.en-US.tsx"></demo>

### Trigger and controlled state

<demo src="../example/demos/PopoverTriggers.en-US.tsx"></demo>

<demo src="../example/demos/PopoverControlled.en-US.tsx"></demo>

<demo src="../example/demos/PopoverEvents.en-US.tsx"></demo>

<demo src="../example/demos/PopoverDisabled.en-US.tsx"></demo>

## Interaction and control

### Interactive content and retained state

With `hideEmpty`, the panel is hidden when the title is empty and the body contains only whitespace. The `open` state is unchanged and the panel appears when content becomes available. Component nodes count as content.

<demo src="../example/demos/QuickNote.en-US.tsx"></demo>
