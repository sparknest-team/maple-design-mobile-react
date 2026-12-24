Autoplay interval is business playback cadence (business-clock), not CSS duration. Autoplay remains off by default; `true` uses 3000ms, with existing numeric/config intervals and hover/focus/hidden pause rules. Cancellation/replacement invalidates old playback work; delivery consumes once before navigation. Retained inactive/disposed `next`/`prev`/`to`, keyboard and wheel cannot navigate or intercept input. Activation creates fresh observer/event bindings; detached deliveries cannot use a newer active state to reschedule.

## Basic examples

### Basic Usage

<demo src="../example/demos/BasicImages.en-US.tsx"></demo>

## Direction and layout

### Vertical Carousel

<demo src="../example/demos/VerticalImages.en-US.tsx"></demo>

### Multiple Slides Per View

The demo shows 2.5 items and lets you drag or toggle acceptance and looping. Current is the parent-accepted page index starting at 1, Proposal records requests, and Changes counts `onChange` notifications. When updates are rejected, a request or `onChange` does not mean the model changed. Accepted updates allow dragging in either direction; disabling looping prevents crossing the ends.

<demo src="../example/demos/MultipleSlides.en-US.tsx"></demo>

### Centered Slides

<demo src="../example/demos/CenteredSlides.en-US.tsx"></demo>

### auto-sized

Reverse cards reorders the same uniquely keyed cards (their distinct widths are the demo keys). Current is positional, not a business-card identity: slide number 2 changes from 220px to 180px without changing the index or event count. Drag left to slide number 3, restore order to show 180px there, then drag right to slide number 2. Reordering alone emits no change. Arbitrary insertion/sorting, identity-following selection, reordering during a held gesture and physical touch remain unverified.

When the active fifth card is removed, parent Current stays 5 without another change; the view clamps it to the remaining fourth card and centers that card. A subsequent left drag wraps to 1 and updates the model once. Applications that need immediate parent-index correction must update `value` themselves. Arbitrary reordering and deletion during a held gesture remain unverified.

Empty temporarily removes every card: navigation is disabled and dragging emits no change. Turning it off restores the configured cards without switching. Clearing and restoring from slide number 1 allows a subsequent right drag to wrap to the last item. This does not cover nonzero out-of-range controlled indices or clearing during a held gesture.

Clearing from slide number 4 retains the parent Current and change count. Restoring centers the last card; the next left drag wraps to 1 and emits once. Empty content does not force the controlled parent value to 0. Active-card deletion, arbitrary invalid indices and clearing during a held gesture remain unverified.

Extra card appends a 200px fifth item without changing a valid current index or incrementing Changes. Drag right from the first item to reach it, then right again to the original last item before removing the extra card. The index and count stay unchanged; dragging left then wraps across the restored four-item boundary. This covers removing an inactive final item, not deleting the active item, arbitrary reordering, or changes during a held gesture.

Drag to the last item, then enable Wider cards (80px added per item) and the 300px viewport. Resizing does not change the model or increment Changes: the current 340px card recenters, and a left drag can wrap to the first item. Restoring both switches recenters again. This paragraph describes `ResizeObserver` updates after a completed gesture, not resizing while holding a drag.

Items have different widths. Dragging keeps the current item centered and can loop across either end. Current shows the accepted page index starting at 1; Changes counts `onChange` notifications.

<demo src="../example/demos/AutoWidthSlides.en-US.tsx"></demo>

## Navigation and effects

### Navigation Arrows

Use `showArrow` to control when arrows appear: `always`, `hover`, or `never`. Both libraries default to `always`.

<demo src="../example/demos/NavigationArrows.en-US.tsx"></demo>

### Indicator style and position

All indicator presets use the same three local slides and active-slide model. Click an indicator or a navigation arrow in any specimen: every specimen changes to the same slide. The first group compares `dot`, `line` and `slider`; the second compares `top` and `outer` positions. The grid stacks on narrow screens.

<details>
<summary>Configuration details and limits</summary>

#### Indicator Types

Use `indicatorType` for `dot`, `line`, or `slider`. Hide indicators with `indicator={false}`.

</details>

<demo src="../example/demos/IndicatorComparison.en-US.tsx"></demo>

### Transition effects

Change adjacent slides to compare fade, card and slide effects independently of autoplay and input methods.

<details>
<summary>Configuration details and limits</summary>

#### Fade Effect

Use the indicator buttons to switch pages. Inactive slides become transparent and inert. All slides overlap in one grid cell, keeping the active slide at the viewport width rather than splitting the track into columns.

#### Card Effect

The active slide uses full scale and opacity; neighboring slides are scaled down and dimmed. Previous/next buttons retain native keyboard activation.

</details>

<demo src="../example/demos/EffectComparison.en-US.tsx"></demo>

### Custom Indicator

<demo src="../example/demos/PageIndicators.en-US.tsx"></demo>

## Playback and interaction

### Forbid Loop

<demo src="../example/demos/NonLoopingImages.en-US.tsx"></demo>

### Autoplay

The demo uses a 2000ms interval. Displayed slide numbers start at 1; API indices remain one-based. Toggle playback off/on to stop/resume. Focus inside the carousel also pauses playback.

Enable autoplay with `autoPlay`. `true` uses a 3000ms interval; a number is the interval in milliseconds.

<demo src="../example/demos/PhotoAutoplay.en-US.tsx"></demo>

### Autoplay with Hover to Pause

<demo src="../example/demos/HoverPause.en-US.tsx"></demo>

### Trigger with Hover

<demo src="../example/demos/HoverImages.en-US.tsx"></demo>

### Mousewheel Control

Wheeling over the carousel changes slides without scrolling the outer page. With `loop` enabled, moving backward from the first slide selects the last. This is separate from touch dragging.

<demo src="../example/demos/WheelImages.en-US.tsx"></demo>

### Keyboard Control

<demo src="../example/demos/KeyboardImages.en-US.tsx"></demo>

### Handle Change

<demo src="../example/demos/ImageChange.en-US.tsx"></demo>

### controlled

<demo src="../example/demos/ControlledPage.en-US.tsx"></demo>

### interactive-content

The current index and change count expose the controlled model. Arrow/Home/End keys and mouse text selection inside inputs remain native editing actions, not slide navigation. Drag the background or focus the carousel container and press an arrow key to change slides; returning to a slide retains its input text. This example does not demonstrate saving text externally or physical touch selection.

<demo src="../example/demos/EditableSlides.en-US.tsx"></demo>

## Lifecycle

### Scheduler lifecycle

Changing content, restarting navigation or unmounting cancels pending slide movement. Autoplay timing is independent of CSS transitions.

<demo src="../example/demos/PlaybackLifecycle.en-US.tsx"></demo>

### Intro

Displays a collection of items that can be scrolled and swiped. Both libraries support `effect` and `centeredSlides`.
