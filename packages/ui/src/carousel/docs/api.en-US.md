## Carousel API

Import `Carousel` and `CarouselItem` (or `Carousel.Item`) from `@maple-design/ui-react/carousel`, and its stylesheet from `@maple-design/ui-react/carousel/style`.

### Carousel Props

Declare slides using `Carousel.Item`; page numbers are one-based (starting at `1`). Autoplay pauses automatically whenever the document or an enclosing ancestor (including a Shadow DOM host) becomes hidden, starting a fresh interval once visible again. Runtime layout changes cancel any drag gesture currently in progress.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | - | Controlled active slide number (1-based). |
| `defaultValue` | `number` | `1` | Initial active slide number in uncontrolled mode (1-based). |
| `loop` | `boolean` | `true` | Enables continuous wraparound navigation. |
| `autoPlay` | `boolean \| number \| { interval?: number; hoverToPause?: boolean }` | `false` | Autoplay configuration: boolean, interval in milliseconds, or `{ interval, hoverToPause }`. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Slide axis direction. |
| `height` | `string \| number` | - | Explicit height of the carousel viewport. |
| `slidesPerView` | `number \| "auto"` | `1` | Number of slides visible per view, or `"auto"` to size slides from their own dimensions. |
| `spaceBetween` | `string \| number` | `0` | Gap between adjacent slides. |
| `centeredSlides` | `boolean` | `false` | Centers the active slide within the viewport. |
| `effect` | `"slide" \| "fade" \| "card"` | `"slide"` | Visual transition effect. |
| `moveSpeed` | `number` | - | Transition duration in milliseconds. |
| `transitionTimingFunction` | `string` | - | CSS easing timing function for slide transitions. |
| `touchable` | `boolean` | `true` | Enables touch swipe navigation. |
| `draggable` | `boolean` | `false` | Enables mouse drag navigation. |
| `mousewheel` | `boolean` | `false` | Enables mouse-wheel navigation. |
| `keyboard` | `boolean` | `false` | Enables arrow-key navigation. |
| `showArrow` | `"always" \| "hover" \| "never"` | `"always"` | Visibility policy for previous/next navigation arrows. |
| `arrowClass` | `string` | - | Custom class name applied to navigation arrows. |
| `previousButtonAriaLabel` | `string` | - | Accessible label for the previous-slide button. |
| `nextButtonAriaLabel` | `string` | - | Accessible label for the next-slide button. |
| `indicator` | `boolean` | `true` | Whether to render pagination indicators. |
| `indicatorType` | `"dot" \| "line" \| "slider"` | `"dot"` | Indicator visual style. |
| `indicatorPosition` | `"bottom" \| "top" \| "left" \| "right" \| "outer"` | `"bottom"` | Placement of pagination indicators. |
| `indicatorClass` | `string` | - | Custom class name applied to the indicator container. |
| `indicatorColor` | `string` | - | Custom color for pagination indicators. |
| `trigger` | `"click" \| "hover"` | `"click"` | User interaction that activates an indicator item. |

### Carousel Render Props

`CarouselSlotScope` includes all `CarouselInstance` navigation commands (`next`, `prev`, `to`, `resize`) plus `{ slideNumber, length, hovering }`.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Slide elements composed with `Carousel.Item`. |
| `renderPrev` | `(scope: CarouselSlotScope) => ReactNode` | Custom renderer for the previous-slide control. |
| `renderNext` | `(scope: CarouselSlotScope) => ReactNode` | Custom renderer for the next-slide control. |
| `renderIndicator` | `(scope: CarouselSlotScope) => ReactNode` | Custom renderer for the pagination indicator bar. |

### Carousel Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | Fired when the active 1-based slide number changes. |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | Fired on slide changes with the new slide number, previous slide number, and whether navigation was user-initiated. |

### Carousel Instance Methods

Access `CarouselInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | Advances to the next slide. |
| `prev` | `(options?: CarouselToOptions) => void` | Moves to the previous slide. |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | Jumps to the specified 1-based slide number. |
| `resize` | `() => void` | Remeasures viewport and slide geometry after external layout changes. |

### Carousel.Item Props and Ref

`Carousel.Item` (`CarouselItem`) accepts native `HTMLDivElement` attributes and renders slide content via `children`. Off-view slides are marked `aria-hidden` and `inert`, handing focus back to the carousel root if needed. `ref` (`CarouselItemInstance`) forwards to the slide's native `HTMLDivElement`.
