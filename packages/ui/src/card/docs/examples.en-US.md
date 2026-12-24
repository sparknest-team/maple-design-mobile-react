A surface container supporting titles, subtitles, covers, dividers, footer actions and floating expansion.

## Basic examples

### Basic usage and subtitle

Wrap the card with `Loading` when a loading overlay is needed.

<demo src="../example/demos/CardBasics.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for content grouping and visual hierarchy. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

<demo src="../example/demos/CardAppearanceLab.en-US.tsx"></demo>

### Card sizes and heading levels

Size controls spacing. Choose a heading level from `h1` to `h6`. Card uses plain text for its title by default. The preview shows the active combination, font sizes and gaps above the title and description. Turn off “Show description” to hide the description and its spacing. Turn off “Show content” to omit body content; the body container and its spacing disappear. The title and its description form the card header. From `xs` through `xl`, their gap is 2px, 4px, 6px, 8px and 10px, respectively.

<demo src="../example/demos/CardSizeAndHeadings.en-US.tsx"></demo>

### Hover style

<demo src="../example/demos/CardHoverable.en-US.tsx"></demo>

## Layout and arrangement

### Images and directions

Title, content and actions follow reading order. Default floating actions sit at inline end; images and custom slots are not mirrored.

<demo src="../example/demos/CardCoverLayout.en-US.tsx"></demo>

### Composing Tabs and nested cards

Enable `swipeable` to switch tabs with horizontal touch gestures in the content area. The table uses `data-tabs-no-swipe` to preserve horizontal scrolling; swipe outside the table to switch tabs.

Card contains the report, Tabs switch analysis views, and Section groups the content in each view. The industry view uses a deeper heading level for upstream and downstream topics. Wide tables scroll within their own container on small screens.

<demo src="../example/demos/CardNestedTabs.en-US.tsx"></demo>

## Content and presentation

### Long title and tooltip

<demo src="../example/demos/CardLongTitle.en-US.tsx"></demo>

## Customization and slots

### Custom header

<demo src="../example/demos/CardCustomHeader.en-US.tsx"></demo>

### Content slots

<demo src="../example/demos/CardContentSlots.en-US.tsx"></demo>

## Interaction and control

### Ripple and click

<demo src="../example/demos/CardRippleClick.en-US.tsx"></demo>

### Floating and close

<demo src="../example/demos/CardDemo.en-US.tsx"></demo>

## Lifecycle and edge cases

### Floating scheduler lifecycle

<demo src="../example/demos/CardFloatingLifecycle.en-US.tsx"></demo>
