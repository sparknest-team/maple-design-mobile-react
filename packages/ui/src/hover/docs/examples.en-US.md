Style binding is performed when the pointer hovers the target element, and the current hovering state can also be obtained through a callback function, with selective enablement on desktop or mobile.

## Basic examples

### Style Binding

The style binding is performed when the pointer hovers over the bound element, and canceled when the pointer leaves the element.

Object styles override only the supplied properties. Leaving or disabling restores their original inline values and `!important` priorities; changing the `desktop` / `mobile` device filter removes old listeners.

`HoverOverlay` opacity transitions respect `prefers-reduced-motion: reduce` and are disabled when reduced motion is requested.

<demo src="../example/demos/HoverStyleBinding.en-US.tsx"></demo>

## Interaction and control

### Function Binding

The callback function is triggered when the pointer enters and leaves, carrying the current hover state.

<demo src="../example/demos/HoverFunctionBinding.en-US.tsx"></demo>

### Selectively Enable For Different Devices

Considering the differences in `hover` effects across platforms, pass the `device` prop to enable hover bindings only on a specific device class.

Only enabled on desktop:

```tsx
<MpHover device="desktop" value={{ color: "#fff" }}>
  {(ref) => <MpPaper ref={ref}>HOVER</MpPaper>}
</MpHover>
```

Only enabled on mobile:

```tsx
<MpHover device="mobile" value={{ color: "#fff" }}>
  {(ref) => <MpPaper ref={ref}>HOVER</MpPaper>}
</MpHover>
```
