# Ripple

Ripple decorates an existing HTML element. Attach the ref passed to its child function to the interactive host. For direct integration, use useRippleRef with the same optional color and disabled settings. Disabling the effect preserves native clicks and keyboard behavior. A global Context.enableRipple change controls subsequent waves. Color updates apply to newly created waves.

```tsx
import { useState, type CSSProperties } from "react";
import { useRippleRef } from "@maple-design/ui-react/ripple";

const slowMotion = {
  "--mp-ripple-expand-duration": "600ms",
  "--mp-ripple-fade-duration": "800ms",
} as CSSProperties;

export default function RippleCounter() {
  const [count, setCount] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const slowRef = useRippleRef<HTMLButtonElement>({ disabled });
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={disabled}
          onChange={(event) => setDisabled(event.target.checked)}
        />
        Disable this ripple
      </label>
      <MpRipple color="#4278cc" disabled={disabled}>
        {(ref) => (
          <button
            type="button"
            ref={ref}
            onClick={() => setCount((value) => value + 1)}
          >
            Confirm delivery
          </button>
        )}
      </MpRipple>
      <output>Confirmations {count}</output>
      <button
        ref={slowRef}
        type="button"
        style={slowMotion}
        onClick={() => setCount((value) => value + 1)}
      >
        Confirm with a slower ripple
      </button>
    </div>
  );
}
```

## CSS variables

| CSS | Default |
| --- | --- |
| `--mp-ripple-color` | `currentColor` |
| `--mp-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` |
| `--mp-ripple-expand-duration` | `200ms` |
| `--mp-ripple-fade-duration` | `140ms` |
