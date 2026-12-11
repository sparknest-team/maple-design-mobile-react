# Color scales

[Open the example source](../example/basic.en-US.tsx)

```tsx
import "@maple-design/ui-react/style";

const hues = [
  ["primary", "Primary"], ["success", "Success"], ["warning", "Warning"],
  ["danger", "Danger"], ["info", "Information"], ["gray", "Gray"],
];

export default function PaletteExample() {
  return (
    <section aria-label="Color scales">
      {hues.map(([hue, label]) => (
        <div key={hue}>
          <h3>{label}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
            {Array.from({ length: 10 }, (_, index) => {
              const step = index + 1;
              const token = `--mp-${hue}-${step}`;
              return (
                <div key={step} title={token} style={{ background: `rgb(var(${token}))`, padding: 12 }}>
                  <span style={{ background: "var(--mp-color-body)", color: "var(--mp-color-text-1)", padding: 2 }}>{step}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
```
