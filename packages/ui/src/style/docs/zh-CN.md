# 阴影层级

导入完整样式后，可以用 `mp-elevation--0` 到 `mp-elevation--24` 为表面设置阴影。

```tsx
import "@maple-design/ui-react/style";

export default function ElevationExample() {
  return (
    <ol aria-label="阴影等级" style={{ display: "flex", flexWrap: "wrap", gap: 20, listStyle: "none", padding: 16 }}>
      {Array.from({ length: 25 }, (_, level) => (
        <li key={level} className={`mp-elevation--${level}`} style={{ padding: 16 }}>
          阴影等级 {level}
        </li>
      ))}
    </ol>
  );
}
```
