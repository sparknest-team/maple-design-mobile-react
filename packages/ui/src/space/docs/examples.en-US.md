Add spacing between adjacent items in a row or column.

## Basic examples

### Basic Use

<demo src="../example/demos/SpaceBasic.en-US.tsx"></demo>

## Appearance and states

### Space Size

Use `size={12}` for equal spacing, or `size={[8, 24]}` for an 8px row gap and a 24px column gap. Switching direction keeps those gaps on the same axes.

<demo src="../example/demos/SpaceSize.en-US.tsx"></demo>

### xs / sm / md / lg / xl

The default row × column gaps in pixels are xs 4×4, sm 8×6, md 12×8, lg 16×12 and xl 24×16.

<demo src="../example/demos/SpacePresets.en-US.tsx"></demo>

## Layout and arrangement

### Vertical

<demo src="../example/demos/SpaceVertical.en-US.tsx"></demo>

### Main-axis alignment comparison

Inherits the nearest native `dir`. `direction="row"` follows reading order; `column` remains top to bottom. justify/align flex-start and flex-end follow their respective flex axes. `size=[rowGap, columnGap]` always describes row and `column` gaps without swapping in RTL. Wrapping and `split` nodes follow content order. Direction changes do not reverse data or recreate children with stable keys.

Compare end, center and space-between alignment while observing how remaining space is allocated.

<demo src="../example/demos/CrossAxisAlign.en-US.tsx"></demo>

### Explicit Wrapping

<demo src="../example/demos/SpaceWrap.en-US.tsx"></demo>

### Space Around

<demo src="../example/demos/SpaceAround.en-US.tsx"></demo>

### Layout and alignment

Use this example for space. Adjust direction, cross-axis alignment, main-axis distribution and compare the component with the same data. Keep the content unchanged while comparing the available settings.

<demo src="../example/demos/SpaceLayout.en-US.tsx"></demo>

## Interaction and control

### Interactive layout

Toggle direction, column gap and wrapping, or add/remove items. Row gap stays 8px; column gap switches between 8px and 24px. Direction does not swap these geometric axes. The narrow preview scrolls horizontally without wrapping.

<demo src="../example/demos/SpaceInteractive.en-US.tsx"></demo>

## Separators and wrapping

### Split wrapping and content state

Change wrapping, direction and order after typing a draft. A separator stays with its preceding item and may appear at a line end.

<demo src="../example/demos/SpaceDemo.en-US.tsx"></demo>
