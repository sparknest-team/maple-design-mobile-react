# Elevation

Import the full stylesheet to apply a shadow from `mp-elevation--0` through `mp-elevation--24` to a surface.

```tsx
import "@maple-design/ui-react/style";

export default function ElevationExample() {
  return (
    <ol aria-label="Elevation level" style={{ display: "flex", flexWrap: "wrap", gap: 20, listStyle: "none", padding: 16 }}>
      {Array.from({ length: 25 }, (_, level) => (
        <li key={level} className={`mp-elevation--${level}`} style={{ padding: 16 }}>
          Elevation level {level}
        </li>
      ))}
    </ol>
  );
}
```
