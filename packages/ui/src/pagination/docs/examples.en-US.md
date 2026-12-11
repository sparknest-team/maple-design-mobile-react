## Basic examples

### Basic and two-way binding

<demo src="../example/demos/PaginationDemo.en-US.tsx"></demo>

## Appearance and states

### Five sizes and elevation

<demo src="../example/demos/Sizes.en-US.tsx"></demo>

### Disabled and hide on single page

<demo src="../example/demos/Disabled.en-US.tsx"></demo>

## Pagination modes and information

### Simple mode

Simple and compact layouts use the current-page field to jump. Custom page buttons, ellipsis content and jumper affixes apply in full mode.

<demo src="../example/demos/Simple.en-US.tsx"></demo>

### Page window and ellipsis

Tab to a page or ellipsis and press Enter or Space. The current page uses aria-current and the ellipsis jumps across a group of pages.

<demo src="../example/demos/PageWindow.en-US.tsx"></demo>

### Totals, page sizes and jumpers

Press Enter or leave the field to jump. Out-of-range integers go to the nearest page. Invalid input restores the current page.

<demo src="../example/demos/AuxiliaryControls.en-US.tsx"></demo>

## Page size, navigation and buttons

### Custom page slots and styles

<demo src="../example/demos/CustomButtons.en-US.tsx"></demo>

## Responsive layout and data changes

### Container width and compact layout

Narrow the container to collapse the page list while keeping the page-size selector. Turn off responsive layout to keep the full page list.

<demo src="../example/demos/Responsive.en-US.tsx"></demo>

### Data changes and auto adjustment

Start on page 18, reduce the total to 25, then reset. Turn off automatic adjustment and repeat to compare the current page.

<demo src="../example/demos/DataChanges.en-US.tsx"></demo>

### Full feature controls

<demo src="../example/demos/FullFeatures.en-US.tsx"></demo>

### Keep an unsubmitted page while resizing

Type 08, click Expand pagination, then click Narrow pagination. The field restores 08 while the current page stays at 4. Focus the field and press Enter to go to page 8.

<demo src="../example/demos/JumperDraft.en-US.tsx"></demo>
