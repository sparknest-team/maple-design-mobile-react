Maple provides 25 shadow elevation classes (`mp-elevation--0` … `mp-elevation--24`) to express surface depth across cards, sheets, and floating panels. Desktop Cedar provides the matching `c-elevation--0` … `c-elevation--24` classes.

### Import stylesheet

Elevation rules ship in both the full stylesheet and the standalone utilities entry:

```ts
import "@maple-design/ui-react/style";
// or standalone utilities
import "@maple-design/ui-react/utilities/style";
```

### Basic usage

Shadow intensity ranges from `0` (flat) to `24` (maximum altitude). Pairing elevation classes with semantic surface tokens (such as `--mp-sys-color-surface-default` or `--mp-paper-background-color`) adapts cleanly inside scoped `<ThemeProvider>` light and dark boundaries:

```tsx
import { Space } from "@maple-design/ui-react/space";
import "@maple-design/ui-react/style";

export function ElevationGrid() {
  return (
    <Space wrap size={[24, 16]} justify="space-between">
      {Array.from({ length: 25 }, (_, level) => (
        <div
          key={level}
          className={`mp-elevation--${level}`}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: 88,
            height: 88,
            borderRadius: 4,
            background: "var(--mp-paper-background-color)",
          }}
        >
          {level}
        </div>
      ))}
    </Space>
  );
}
```
