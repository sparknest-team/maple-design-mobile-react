Collects transient commands for the current object, such as overflow actions, context menus and the extra actions of a button. Use [Select](/en-US/components/select/) to pick form data and [Cascader](/en-US/components/cascader/) to pick hierarchical data.

Use `placement` to choose the popup direction, defaulting to `bottom`; `cover` controls overlap with the trigger. Use `autoFitPopupWidth` to match trigger width and `popupMaxHeight` to limit menu height.

## Basic examples

### Overflow Actions

Pass the trigger element as `children` and describe commands with `options`. `type: 'divider'` renders a separator.

<demo src="../example/demos/MenuDemo.en-US.tsx"></demo>

## Appearance and states

### Disabled State

`disabled` on the menu disables the whole popup; on an option it disables that option and its descendants.

<demo src="../example/demos/DisabledMenuActions.en-US.tsx"></demo>

## Options and hierarchy

### Groups, submenus and option content

Compare flat groups, nested menus and option content. Expand or select options to inspect their hierarchy.

<details>
<summary>Configuration details and limits</summary>

#### Option Group

Group commands with `{ type: 'group', children }` inside `options`; no extra group component is needed. A group is purely visual and does not add a level.

#### Submenu

A plain option with `children` becomes a submenu. Every level shares `submenuTrigger`, which expands on tap by default; switching it to `'hover'` applies to all levels too. It cannot be set per option, so a single tree never mixes two expansion styles.

#### Custom Option Content

Prefer passing `icon`, `extra` or a ReactNode directly on the option; all three also accept a render function receiving `{ option, active, level }`. To render a whole data set uniformly, use the `optionLabel`, `optionIcon` and `optionExtra` render props.

`active` means this exact option matches the active value. An active descendant does not select its parent. Descendant selection and submenu opening remain private styling state. MenuOption uses `highlight` for visual emphasis without changing selection.

</details>

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Submenus expand in reading order; enter/return horizontal keys follow the current direction, while Up/Down and boundary navigation preserve order and skip disabled options. Menus mounted externally inherit the source direction. Direction changes do not change selection.

<demo src="../example/demos/FileActionGroups.en-US.tsx"></demo>

### Selection and visual emphasis

`active` is `false` on a parent whose child is active. The three examples compare render functions, render props and manual MenuOption content; `highlight` only emphasizes a row.

<demo src="../example/demos/RenderActiveMenuChoice.en-US.tsx"></demo>

### Option values

Give each command a stable, unique `value` when adding, removing or reordering options. Numeric `0`, string `'0'` and boolean `false` are different values.

## Triggers and positioning

### Context Menu

Right click inside the target area. Set both `trigger="contextMenu"` and `alignPoint`. The menu stays at the activation point as the pointer moves; another right click updates its position.

<demo src="../example/demos/ContextFileActions.en-US.tsx"></demo>

### With SplitButton

[SplitButton](/en-US/components/split-button/) already wraps a button together with a dropdown command menu and describes extra actions through `MenuOption`.

### Trigger

<demo src="../example/demos/ChooseMenuTrigger.en-US.tsx"></demo>

### Placement

Use `placement` to choose the preferred popup position relative to the trigger. See Menu Props for the available values. Automatic fitting can change the final position when space is limited.

<demo src="../example/demos/PlaceFileMenu.en-US.tsx"></demo>

### Positioning strategy

Both root and nested menus use the same reactive `strategy` (`absolute` by default or `fixed`). Changing it does not change selection or close the menu. `popupContainer` independently controls mounting; `fixed` does not automatically escape transformed ancestors.

<demo src="../example/demos/FixedFileMenu.en-US.tsx"></demo>

### Popup Max Height

<demo src="../example/demos/NestedMenuHeight.en-US.tsx"></demo>

### Switching triggers

Clicking another hover-open sibling trigger closes the previous menu. Clicking inside a submenu keeps its parent open.

## State and content customization

### Selected Value and Select Event

Use `modelValue` to keep the active value. Activating a command calls `onModelValueChange` first and then `onSelect(value, option, event)`; `onSelect` means a menu item was activated, not that a form value changed.

<demo src="../example/demos/SelectedFileFormat.en-US.tsx"></demo>

### Controlled Open State

<demo src="../example/demos/ControlledFileMenu.en-US.tsx"></demo>

### Footer

<demo src="../example/demos/FileMenuFooter.en-US.tsx"></demo>
