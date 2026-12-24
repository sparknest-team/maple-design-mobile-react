A content area which can be collapsed and expanded. Examples match Cedar Design Web, with a more compact mobile layout.

## Basic examples

### Basic usage

Group and hide complex content. Multiple panels can stay open.

<demo src="../example/demos/CollapseDemo.en-US.tsx"></demo>

## Appearance and states

### Disabled

Disable a panel with `disabled`.

<demo src="../example/demos/Disabled.en-US.tsx"></demo>

## Layout and arrangement

### Nested panels

Panels can be nested.

<demo src="../example/demos/Nested.en-US.tsx"></demo>

### Expanded offset

Control the gap between expanded panels with `offset`.

<demo src="../example/demos/Offset.en-US.tsx"></demo>

### Icon position

Set `expandIconPosition` to `left` or `right`.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Header and expanded content inherit reading direction; changing direction preserves expansion. expandIconPosition left/right remain physical sides. Custom expansion graphics are not mirrored automatically.

<demo src="../example/demos/IconPosition.en-US.tsx"></demo>

## Content and presentation

### Accordion

Use `accordion` so only one panel is open. `value` remains an array with at most one item.

<demo src="../example/demos/Accordion.en-US.tsx"></demo>

### Borders and dividers

Compare outer borders and separators between panels, including their appearance while expanded.

<details>
<summary>Configuration details and limits</summary>

#### Borderless

Hide the border with `bordered={false}`.

#### Divider

Control item dividers with `divider`.

</details>

<demo src="../example/demos/Borders.en-US.tsx"></demo>

### Extra

Set extra content with the `extra` prop. Clicking it does not toggle the panel.

<demo src="../example/demos/Extra.en-US.tsx"></demo>

### Expand icon

Customize the expand icon. The parent `expandIcon` renderer is used by items without their own icon.

<demo src="../example/demos/ExpandIcon.en-US.tsx"></demo>

### Destroy on hide

Destroy panel content after collapse with `destroyOnHide`.

<demo src="../example/demos/DestroyOnHide.en-US.tsx"></demo>

## Customization and slots

### Custom style

Customize panel styles.

<demo src="../example/demos/CustomStyle.en-US.tsx"></demo>

## Interaction and control

### Toggle all

Use `toggleAll` to expand or collapse all panels. It is a no-op in accordion mode.

<demo src="../example/demos/ToggleAll.en-US.tsx"></demo>
