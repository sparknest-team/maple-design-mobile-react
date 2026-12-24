Demo scroll containers use the current theme background to keep list text readable in dark mode.

A behavioral infinite loader. It handles bottom detection and pagination status only; compose it with `List`, `Cell`, or custom content.

## Basic examples

### Basic Usage

<demo src="../example/demos/InfiniteScrollDemo.en-US.tsx"></demo>

## Content and presentation

### Retry on Error

<demo src="../example/demos/InfiniteScrollRetry.en-US.tsx"></demo>

## Customization and slots

### Custom Status

<demo src="../example/demos/InfiniteScrollCustom.en-US.tsx"></demo>

## Lifecycle and edge cases

### Measurement Binding Lifecycle

Without `target`, the nearest scrolling ancestor is resolved automatically. CSS selectors/`HTMLElement` are accepted. Numeric `bottomOffset` uses px; strings use full CSS lengths including `rem`/`em`/`vh`/`vw`/`calc(...)`.

<demo src="../example/demos/InfiniteScrollBinding.en-US.tsx"></demo>

#### Error region and retry

Use a button for custom retry, supporting Enter/Space. Simulated requests clean timers on unmount/deactivation to avoid later writes. The default error area retries on click; a custom `error` render function can use the same `retry` method:

```tsx
<MpInfiniteScroll
  status={status}
  onStatusChange={setStatus}
  onLoad={loadMore}
  onRetry={loadMore}
  error={(retry) => <MpButton onClick={retry}>Reload</MpButton>}
/>
```

#### Composing PullRefresh

Use `disabled` to pause pagination while refreshing. Then replace data, reset `status`, re-enable and call `infiniteScrollRef.current?.check()` if needed. Hidden tabs or React `Activity` boundaries do not load; reactivation checks automatically. At the bottom threshold, the component synchronously calls `onStatusChange("loading")`, then `onLoad` and locks immediately. After requests settle, parents must set `"idle"`, `"error"`, or `"finished"`. `retry()` triggers `onRetry` only, not `onLoad`.
