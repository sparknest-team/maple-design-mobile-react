# Tooltip

Hover over the button or focus it with Tab to read the hint. Press Escape to dismiss it.

```tsx
export default function DraftHint() {
  return (
    <MpTooltip content="Only you can see this draft." status="info">
      <button type="button">Save draft</button>
    </MpTooltip>
  );
}
```

Import `tooltipProps` from the package root or the component subpath. Use `Tooltip.setPropsDefaults` to configure defaults. Explicit instance props take precedence.
