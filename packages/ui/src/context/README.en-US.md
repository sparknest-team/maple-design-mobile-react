# Context

Context controls ripple creation and the layer used by the next opened popup. The defaults are enableRipple = true and zIndex = 2000. Change zIndex at application startup to place future popups above another surface. A change applies to subsequent openings. Waves already in flight finish normally.

```tsx
import { useEffect, useRef } from "react";
import Context, { useUIContext } from "@maple-design/ui-react/context";

export default function RipplePreference() {
  const { enableRipple: enabled } = useUIContext();
  const original = useRef<boolean | undefined>(undefined);
  useEffect(() => {
    return () => {
      if (original.current !== undefined)
        Context.enableRipple = original.current;
    };
  }, []);
  function change(enabled: boolean) {
    original.current ??= Context.enableRipple;
    Context.enableRipple = enabled;
  }
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={enabled}
          onChange={(event) => change(event.target.checked)}
        />
        Enable ripple effects
      </label>
      <MpButton>Preview ripple</MpButton>
    </div>
  );
}
```
