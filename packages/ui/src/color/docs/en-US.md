# Semantic colors

[Open the example source](../example/basic.en-US.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

const statuses = ["primary", "success", "warning", "danger", "info"];
const levels = [1, 2, 3, 4];

export default function ColorExample() {
  return (
    <section aria-label="Semantic colors" style={{ display: "grid", gap: 12 }}>
      <h3>Status colors</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {statuses.map(status => (
          <span key={status} className={`mp-${status} mp-bg-${status}`} style={{ padding: 8 }}>mp-{status}</span>
        ))}
      </div>
      <h3>Text, fill, border and background</h3>
      {["text", "fill", "color-border", "bg"].map(kind => (
        <div key={kind} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(kind === "bg" ? [0, 1, 2] : levels).map(level => {
            const name = `mp-${kind}-${level}`;
            return <span key={name} className={name} style={{
              padding: 8, border: kind === "color-border" ? "2px solid" : undefined,
            }}>{name}</span>;
          })}
        </div>
      ))}
    </section>
  );
}
```

[Semantic color reference](api.en-US.md)
