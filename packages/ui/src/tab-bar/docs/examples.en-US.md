Display navigation and key actions at the bottom of the page.

## Basic examples

### Basic Usage

<demo src="../example/demos/TabBarBasic.en-US.tsx"></demo>

## Appearance and content

### Pill indicator

Set `variant="pill"` to show a pill behind the selected icon. The default `standard` style changes the selected color.

<demo src="../example/demos/TabBarDemo.en-US.tsx"></demo>

### Show Badge

TabBar badges default to size xs and extend outside the top-right edge of the icon. The `badge` object can override `size`, `position`, `offsetX` and `offsetY`. Dots, counts and `max` are supported in both standard and pill styles.

<demo src="../example/demos/TabBarBadges.en-US.tsx"></demo>

### Custom Color

<demo src="../example/demos/TabBarColors.en-US.tsx"></demo>

### Fab

Use the floating button for a primary action such as creating a post, taking a photo or adding an item. The plus button opens the composer without changing the selected tab.

The button is centered for an even number of tabs and right aligned for an odd number. Use the separate control to compare these layouts.

<demo src="../example/demos/TabBarFab.en-US.tsx"></demo>

### Custom selected label

Use the `children` render callback's `active` parameter to make the selected label bold.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Navigation items follow reading order without changing selection values or item order. Automatic space for a floating button is at inline end; a center button remains centered. Explicit Badge placements remain physical corners.

<demo src="../example/demos/TabBarLabels.en-US.tsx"></demo>

## Value model and interaction

### Match By Name

<demo src="../example/demos/TabBarNames.en-US.tsx"></demo>

### Click and value-change events

Click the current and a different item to distinguish click notifications from value changes.

<demo src="../example/demos/TabBarEvents.en-US.tsx"></demo>

### Uncontrolled selection

<demo src="../example/demos/TabBarUncontrolled.en-US.tsx"></demo>

### Stable keys and selection

Use the same stable identifier for `key` (node identity) and `name` (selection). Avoid array indices as keys.

<demo src="../example/demos/TabBarKeys.en-US.tsx"></demo>

## Async navigation

### Async selection guards

<demo src="../example/demos/TabBarGuard.en-US.tsx"></demo>

## Loading and waiting

### Controlled loading

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Explicit business loading state | `boolean` | `false` |

External `loading` blocks tab switching; internal `beforeChange` waiting is merged for display.

Set `loading` explicitly to display feedback. Ordinary event return values do not drive loading. `beforeChange` hooks retain their documented pending behavior.

<demo src="../example/demos/TabBarLoading.en-US.tsx"></demo>
