The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border). With both status and variant set to `default`, the button has a black background and white text.

Disabled colors depend on the variant: colored solid fills use a lighter status background; text and outline remain transparent with muted status text; tonal keeps its light background. Neutral buttons use disabled neutral colors. Custom color/textColor is suspended while disabled; hover/active feedback and elevation are suppressed.

Both libraries share the same design semantics and examples; package prefixes, themes and registration stay local.

## Basic examples

### Eight statuses

<demo src="../example/basic.en-US.tsx"></demo>

## Appearance and states

### Variants, statuses and sizes

Choose a variant and size to compare eight semantic colors. Filled buttons suit primary actions; text and outline suit secondary actions. The few variant, size and background options are shown directly with button-style RadioGroups. Form/FormItem provide standard field layout; Card carries the background comparison.

<demo src="../example/variants.en-US.tsx"></demo>

### Five sizes

Horizontal buttons and inputs of the same size share the default height and font size within each platform. Cedar heights are 24/28/32/36/44px; Maple heights are 32/40/48/56/64px. Horizontal button padding is 8/12/16/20/24px per side, with a 6px icon-label gap. Stacked buttons keep their separate content-based height. Component-level overrides remain independent.

<demo src="../example/sizes.en-US.tsx"></demo>

### Disabled buttons and links

<demo src="../example/disabled.en-US.tsx"></demo>

### Custom colors

<demo src="../example/custom-color.en-US.tsx"></demo>

## Icons and layout

### Icons and label layouts

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Icons and content follow reading order; stacked content remains top to bottom without mirroring custom graphics. ButtonGroup uses its direction for horizontal arrangement, joined borders and end radii; individual buttons may override text direction. Single buttons retain full radii, and vertical groups keep top-to-bottom order. Native Tab, Enter and Space remain available; ordinary groups do not intercept arrow keys. Disabled and loading behavior is unchanged.

Use built-in icons to compare icon-only, inline and stacked labels across four variants and five sizes. Stacked buttons grow with content and keep at least 8px of top and bottom padding. Omit `children` for icon-only buttons; `shape` controls geometry (follows theme `--mp-button-border-radius` by default, `pill` for capsule, `circle` for `1:1` circle, `rounded` for standard rounded rectangle) and `stacked` controls label layout.

<demo src="../example/icons.en-US.tsx"></demo>

### Block buttons

<demo src="../example/block.en-US.tsx"></demo>

## Button groups

### Group inheritance and overrides

Change the group size and disabled state. Children inherit group settings and can explicitly override color or disabled state.

<demo src="../example/group-inheritance.en-US.tsx"></demo>

### Group layouts

Compare variants and sizes in horizontal and vertical groups: three related appearance dimensions.

<demo src="../example/group-layout.en-US.tsx"></demo>

### Group icons and loading

Compare stacked labels and group direction, then load the first button while the other action remains available. Vertical groups align horizontal icon/text content at the start so different label lengths keep icons aligned.

<demo src="../example/group-content.en-US.tsx"></demo>

## Forms and events

### Form control size comparison

Compare Input, Button, Select, date/time fields and other single-line controls at the same size. Field variants share the height scale; Button uses outline here. DatePicker/TimePicker are panels; this example uses Date/Time fields. The example includes selected and clearable values, removable tags and long multiple selections. Select/Cascader keep the same size height with `tagNowrap`. Long tag text uses ellipsis while removal icons remain available; tags scroll horizontally while clear and arrow controls stay outside the scrolling area. Hover, focus or tap truncated tag text to read its full content; dismiss with an outside click or Escape without changing the selected value. Restore values after clearing to repeat the comparison. Multiline text and wrapping multiple selections can grow with content.

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

### Native form, focus and touch events

<demo src="../example/form.en-US.tsx"></demo>

## Loading and action feedback

### Loading animations, layouts and sizes

Choose a loading layout and indicator size to compare five animations. Click a select arrow to open its menu, then choose an option to close it. Loading buttons keep their label and prevent repeated actions.

<demo src="../example/loading-gallery.en-US.tsx"></demo>

### Loading indicator appearance

<demo src="../example/loading-appearance.en-US.tsx"></demo>

### Ripple and elevation feedback

Click to observe ripple feedback and adjust elevation to compare depth. Disabling the ripple does not disable clicks.

<demo src="../example/feedback.en-US.tsx"></demo>

### Controlled loading and failure recovery

<demo src="../example/controlled-loading.en-US.tsx"></demo>
