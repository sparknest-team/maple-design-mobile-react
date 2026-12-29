## Global component prop defaults

Every declarative component exposes a static `setPropsDefaults` method to customize default prop values for instances rendered afterward. Call it once during client bootstrap before `createRoot(...).render(...)`:

```tsx
import { Button } from "@maple-design/ui-react/button";
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";

Button.setPropsDefaults({
  status: "primary",
  variant: "tonal",
  size: "lg",
});

ThemeProvider.setPropsDefaults({
  tag: "section",
});
```

Explicit props passed on JSX elements always take precedence over configured defaults. Existing mounted instances are not retroactively mutated, and object or factory defaults (such as `styleVars: () => ({ ... })` on `ThemeProvider`) allocate fresh copies per instance.

## Global runtime context (`Context` / `useUIContext`)

Import the `Context` singleton and the `useUIContext` hook from `@maple-design/ui-react` or `@maple-design/ui-react/context`:

```tsx
import { Context, useUIContext } from "@maple-design/ui-react/context";

// Adjust the base z-index for subsequently opened overlays (default: 2000)
Context.zIndex = 2400;

// Disable or enable touch ripple waves globally (default: true)
Context.enableRipple = false;

export function RuntimeStatus() {
  const { zIndex, enableRipple } = useUIContext();
  return (
    <p>
      Base z-index: {zIndex} · Ripple: {enableRipple ? "enabled" : "disabled"}
    </p>
  );
}
```

### Fields and SSR boundaries

| Field | Type | Default | Behavior |
| --- | --- | --- | --- |
| `Context.zIndex` | `number` | `2000` | Base stacking index for overlays (`Popup`, `Dialog`, `Popover`, etc.) opened afterward; already open layers keep their allocated index |
| `Context.enableRipple` | `boolean` | `true` | When `false`, suppresses new ripple waves without disabling click or touch handlers |

`Context` is backed by an external store subscribed via React's `useSyncExternalStore`:

- **SSR & hydration safety**: The server snapshot always reports the deterministic base `zIndex` (`2000`), and dynamic increments run only after client mounting so hydration never mismatches.
- **Not a per-request store**: Because module singletons are shared across requests in the same Node process, never mutate `Context` inside SSR request handlers for request isolation. Test environments keep allocations deterministic for snapshot stability.
