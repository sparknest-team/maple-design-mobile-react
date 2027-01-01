Maple exposes a simple Tabs / TabPane API and an advanced TabsNavs / TabNav / TabsItems / TabItem composition. Bind `value` and `onChange` on Tabs and use explicit unique string or number `name` values on TabPane, TabNav and TabItem. React `key` is separate and is still used for list rendering. Tabs supports six variants, controlled/uncontrolled state, lazy mounting, destroy-on-hide, keyboard navigation, RTL and opt-in swipes.

Put navigation and panels inside the same `Tabs`. Use `onTabClick(name, event)` for tab click handling, external positioning for custom layouts, and `TabBar` for application-level navigation.

## Basic examples

### Simplest usage

For the simplest usage, place `TabPane` components with `title` directly inside `Tabs`; navigation and content are generated automatically.

<demo src="../example/demos/TabsDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance combinations

Use this example for switching between peer content panels. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Appearance and direction

### Visual variants

<demo src="../example/demos/Variants.en-US.tsx"></demo>

### Orientation and indicator position

Switch the orientation and indicator position, or reverse the declaration order of `TabsNavs` and `TabsItems` to place the navigation on the other side of the content.

<demo src="../example/demos/Position.en-US.tsx"></demo>

### Icons and navigation slots

<demo src="../example/demos/Icons.en-US.tsx"></demo>

### Custom internal styles

<demo src="../example/demos/CustomStyle.en-US.tsx"></demo>

## Navigation and content composition

### Navigation only

When only tab navigation is needed, declare `TabNav` entries inside `TabsNavs` without content components.

<demo src="../example/demos/Navigation.en-US.tsx"></demo>

Navigation props and state combinations:

<demo src="../example/demos/NavsReview.en-US.tsx"></demo>

## Content and presentation

### Scrollable navigation and swiping

<demo src="../example/demos/Scrollable.en-US.tsx"></demo>

## Interaction and dynamic tabs

### Lazy mounting

<demo src="../example/demos/LazyTabDrafts.en-US.tsx"></demo>

### Editable tabs

<demo src="../example/demos/EditableDeliveryTabs.en-US.tsx"></demo>

### Controlled switching

With a controlled `value`, the parent can switch the active tab programmatically and read user selections; pass `beforeChange(name, previousName)` when leaving a tab requires unsaved-draft confirmation or async permission validation before `onChange` fire.

<demo src="../example/demos/Controlled.en-US.tsx"></demo>
