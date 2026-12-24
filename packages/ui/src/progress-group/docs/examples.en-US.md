Display multiple values as segments of a single progress track with a matching legend.

## Basic examples

### Basic Usage

<demo src="../example/demos/ProgressGroupBasic.en-US.tsx"></demo>

## Appearance and states

### Progress group sizes and colors

Compare segment sizes and color overrides separately from orientation, circular layouts, overflow and keyboard interaction.

<demo src="../example/demos/ProgressGroupSizesColors.en-US.tsx"></demo>

## Layout and arrangement

### Orientation

Horizontal segments, highlights and hints share the same logical origin. Vertical progress remains top to bottom; rings retain their existing angles and data order.

Built-in effects respect `prefers-reduced-motion: reduce`. Track thickness applies to both horizontal and vertical layouts; circle geometry remains prop-driven.

`orientation` controls linear layout only; circle legend arrangement is unchanged. Circle `strokeWidth` is a number in the 100×100 SVG coordinate system, not a CSS length. `renderText` is displayed even when `showText=false`. When `item.slot` is set, its prefix and `-leading`, `-label`, `-trailing` entries in `slots` are used; missing dynamic entries use built-in content rather than generic `item-*` entries.

The pointer can enter and remain over the tooltip; after leaving, the focused segment's tooltip returns. Escape closes it. Tooltip content is descriptive and should not contain interactive form controls.

<demo src="../example/demos/ProgressGroupDirection.en-US.tsx"></demo>

## Content and presentation

### Circular Segments

<demo src="../example/demos/ProgressGroupCircular.en-US.tsx"></demo>

## Interaction and control

### Overflow and keyboard

The demo's parent updates `max`, `items` and `tooltip` for both shapes; these controls are not built-in editing events. Toggle capacity between 100/200, clear/restore data or disable/enable tooltips. Disabling tooltips removes segments from the Tab order, and clearing data removes their tips. Pointer hover takes precedence over keyboard focus; leaving the hovered segment restores the focused segment's tip.

<demo src="../example/demos/ProgressGroupDemo.en-US.tsx"></demo>

Segments are clipped cumulatively at `max` in both line and circle modes. Legend and tooltip values retain the logical per-item percentages. Non-finite/negative values become zero; invalid `max` falls back to 100. Focus a visible segment with Tab to show its tooltip; Escape dismisses it. Moving the pointer away does not dismiss a focused segment's tooltip. Use `aria-label` to name the group.

All five `size` presets affect line thickness (2/4/8/12/16px), not circle diameter; `circleSize` and `strokeWidth` control circles. CSS-length `circleSize` values are supported.

### Custom Content

<demo src="../example/demos/ProgressGroupContent.en-US.tsx"></demo>
