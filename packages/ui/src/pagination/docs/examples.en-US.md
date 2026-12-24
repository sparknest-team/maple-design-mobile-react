Pagination with a shared API and container-responsive layout.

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

In compact mode the current-page input doubles as the jumper. Custom page, ellipsis and jumper prefix/suffix props apply in full mode.

<demo src="../example/demos/Simple.en-US.tsx"></demo>

### Page window and ellipsis

<demo src="../example/demos/PageWindow.en-US.tsx"></demo>

### Totals, page sizes and jumpers

Enter a page and press Enter or leave the field to jump. Out-of-range integers go to the nearest page. Invalid input restores the current page. Page buttons support Tab, Enter and Space, and the current page has `aria-current="page"`.

Compare total labels, page-size selection and page jumpers. Change the available controls and observe their output.

Use `pageSizeProps.placement` for the page-size selector popup, defaulting to `bottom-start`. The position adjusts when space is limited. This option does not change pagination layout.

<demo src="../example/demos/AuxiliaryControls.en-US.tsx"></demo>

## Page size, navigation and buttons

### Custom page slots and styles

<demo src="../example/demos/CustomButtons.en-US.tsx"></demo>

## Responsive layout and data changes

### Container width and compact layout

At or below compactBreakpoint, the page list collapses and the page-size selector stays available. Set `responsive={false}` to keep the full list.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Page numbers and previous/next meanings remain unchanged; default navigation icons follow reading direction. Page entry, disabled boundaries and selection do not change. Business code controls direction for custom icon renderers.

<demo src="../example/demos/Responsive.en-US.tsx"></demo>

### Data changes and auto adjustment

With `autoAdjust`, changing page size keeps the first visible item in view when possible. An empty result returns to page one. In controlled mode the parent accepts the page update.

<demo src="../example/demos/DataChanges.en-US.tsx"></demo>

### Full feature controls

<demo src="../example/demos/FullFeatures.en-US.tsx"></demo>
