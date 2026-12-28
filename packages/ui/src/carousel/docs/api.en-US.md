## API

Import `Carousel` and `CarouselItem` (or `Carousel.Item`) from `@maple-design/ui-react/carousel`, and its stylesheet from `@maple-design/ui-react/carousel/style`.

### Carousel Props

Declare slides using `Carousel.Item`; page numbers are one-based (starting at `1`). Autoplay pauses automatically whenever the document or an enclosing ancestor (including a Shadow DOM host) becomes hidden, starting a fresh interval once visible again. Runtime layout changes cancel any drag gesture currently in progress.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled active slide number (1-based). | `number` | - |
| `defaultValue` | Initial active slide number in uncontrolled mode (1-based). | `number` | `1` |
| `loop` | Enables continuous wraparound navigation. | `boolean` | `true` |
| `autoPlay` | Autoplay configuration: boolean, interval in milliseconds, or `{ interval, hoverToPause }`. | `boolean \| number \| { interval?: number; hoverToPause?: boolean }` | `false` |
| `orientation` | Slide axis direction. | `"horizontal" \| "vertical"` | `"horizontal"` |
| `height` | Explicit height of the carousel viewport. | `string \| number` | - |
| `slidesPerView` | Number of slides visible per view, or `"auto"` to size slides from their own dimensions. | `number \| "auto"` | `1` |
| `spaceBetween` | Gap between adjacent slides. | `string \| number` | `0` |
| `centeredSlides` | Centers the active slide within the viewport. | `boolean` | `false` |
| `effect` | Visual transition effect. | `"slide" \| "fade" \| "card"` | `"slide"` |
| `moveSpeed` | Transition duration in milliseconds. | `number` | - |
| `transitionTimingFunction` | CSS easing timing function for slide transitions. | `string` | - |
| `touchable` | Enables touch swipe navigation. | `boolean` | `true` |
| `draggable` | Enables mouse drag navigation. | `boolean` | `false` |
| `mousewheel` | Enables mouse-wheel navigation. | `boolean` | `false` |
| `keyboard` | Enables arrow-key navigation. | `boolean` | `false` |
| `showArrow` | Visibility policy for previous/next navigation arrows. | `"always" \| "hover" \| "never"` | `"always"` |
| `arrowClass` | Custom class name applied to navigation arrows. | `string` | - |
| `previousButtonAriaLabel` | Accessible label for the previous-slide button. | `string` | - |
| `nextButtonAriaLabel` | Accessible label for the next-slide button. | `string` | - |
| `indicator` | Whether to render pagination indicators. | `boolean` | `true` |
| `indicatorType` | Indicator visual style. | `"dot" \| "line" \| "slider"` | `"dot"` |
| `indicatorPosition` | Placement of pagination indicators. | `"bottom" \| "top" \| "left" \| "right" \| "outer"` | `"bottom"` |
| `indicatorClass` | Custom class name applied to the indicator container. | `string` | - |
| `indicatorColor` | Custom color for pagination indicators. | `string` | - |
| `trigger` | User interaction that activates an indicator item. | `"click" \| "hover"` | `"click"` |

### Carousel Slots

`CarouselSlotProps` includes all `CarouselInstance` navigation commands (`next`, `prev`, `to`, `resize`) plus `{ slideNumber, length, hovering }`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Slide elements composed with `Carousel.Item`. |
| `renderPrev` | `(scope: CarouselSlotProps) => ReactNode` | Custom renderer for the previous-slide control. |
| `renderNext` | `(scope: CarouselSlotProps) => ReactNode` | Custom renderer for the next-slide control. |
| `renderIndicator` | `(scope: CarouselSlotProps) => ReactNode` | Custom renderer for the pagination indicator bar. |

### Carousel Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | Fired when the active 1-based slide number changes. |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | Fired on slide changes with the new slide number, previous slide number, and whether navigation was user-initiated. |

### Carousel Methods

Access `CarouselInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | Advances to the next slide. |
| `prev` | `(options?: CarouselToOptions) => void` | Moves to the previous slide. |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | Jumps to the specified 1-based slide number. |
| `resize` | `() => void` | Remeasures viewport and slide geometry after external layout changes. |

### CarouselItem Props

`Carousel.Item` (`CarouselItem`) accepts native `HTMLDivElement` attributes and renders slide content via `children`. Off-view slides are marked `aria-hidden` and `inert`, handing focus back to the carousel root if needed. `ref` (`CarouselItemInstance`) forwards to the slide's native `HTMLDivElement`.

## Types

```ts
import {
  Carousel,
  CarouselItem,
  type CarouselArrowType,
  type CarouselAutoPlayConfig,
  type CarouselChangeData,
  type CarouselEffect,
  type CarouselEmits,
  type CarouselExpose,
  type CarouselIndicatorPosition,
  type CarouselIndicatorType,
  type CarouselInstance,
  type CarouselItemInstance,
  type CarouselItemProps,
  type CarouselItemSlots,
  type CarouselOrientation,
  type CarouselProps,
  type CarouselSlotProps,
  type CarouselSlots,
  type CarouselToOptions,
  type CarouselTriggerEvent,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-carousel-arrow-background-color` | `rgb(0 0 0 / 35%)` | `background` |
| `--mp-carousel-arrow-background-color-hover` | `rgb(0 0 0 / 55%)` | `background` |
| `--mp-carousel-arrow-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-carousel-arrow-disabled-opacity` | `0.4` | `opacity` |
| `--mp-carousel-arrow-font-size` | `var(--mp-sys-font-size-xl)` | `font-size` |
| `--mp-carousel-arrow-margin` | `var(--mp-sys-space-4)` | `bottom`, `left`, `right`, `top` |
| `--mp-carousel-arrow-size` | `var(--mp-sys-control-height-md)` | `height`, `width` |
| `--mp-carousel-card-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-carousel-card-opacity` | `0.6` | `opacity` |
| `--mp-carousel-card-scale` | `0.85` | `transform` |
| `--mp-carousel-fade-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-carousel-color-focus` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-carousel-focus-offset` | `2px` | Component styling |
| `--mp-carousel-focus-width` | `2px` | Component styling |
| `--mp-carousel-indicator-color-active` | `var(--mp-sys-color-content-on-dark)` | `background` |
| `--mp-carousel-indicator-color-default` | `rgb(255 255 255 / 35%)` | `background` |
| `--mp-carousel-indicator-dot-size` | `8px` | `height`, `width` |
| `--mp-carousel-indicator-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-carousel-indicator-line-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-carousel-indicator-line-height` | `3px` | `height` |
| `--mp-carousel-indicator-line-width` | `20px` | `width` |
| `--mp-carousel-indicator-outer-margin-bottom` | `var(--mp-sys-space-8)` | `padding-bottom` |
| `--mp-carousel-indicator-position` | `var(--mp-sys-space-4)` | `bottom`, `left`, `right`, `top` |
| `--mp-carousel-navigation-z-index` | `10` | `z-index` |
| `--mp-carousel-transition-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-carousel-transition-timing-function` | `ease` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-carousel-arrow-background-color: rgb(0 0 0 / 35%);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
