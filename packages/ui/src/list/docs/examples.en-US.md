A presentational list. Compose it with `InfiniteScroll` for pagination.

## Basic examples

### basic usage

<demo src="../example/demos/ListBasic.en-US.tsx"></demo>

## Appearance and states

### states

<demo src="../example/demos/ListStates.en-US.tsx"></demo>

## Scrolling and virtualization

### Bounded scrolling

<demo src="../example/demos/BoundedScroll.en-US.tsx"></demo>

### Virtual navigation

The demo uses `Space direction="column"` to place controls above a full-width list. `estimatedSize` estimates unmeasured rows; application rows do not need a fixed height.

Navigation uses rendered row bounds when available and updates virtual padding after measurement. Programmatic scroll events preserve the current alignment while rendering rows; a different native scroll position, a new command, data replacement, deactivation or disposal cancels its deferred correction. `auto` leaves a fully visible row and the rendered window unchanged. Observed root size changes update measurements where `ResizeObserver` is available; arbitrary layout changes are not continuously tracked.

<demo src="../example/demos/virtual-navigation.en-US.tsx"></demo>

### manual usage

<demo src="../example/demos/ListManual.en-US.tsx"></demo>

## Lifecycle

### Lifecycle

On React `Activity` reactivation, the virtual list restores its last recorded vertical and horizontal scroll positions within the current scrollable range. A new scroll command issued during reactivation takes precedence.

<demo src="../example/demos/ListLifecycle.en-US.tsx"></demo>

`scrollIntoView` forwards options to the internal VirtualList `scrollTo` only in virtual mode; it is not a direct native DOM `scrollIntoView` or a local motion timer.
