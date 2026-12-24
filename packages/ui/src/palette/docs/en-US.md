# Color scales

[Open the example source](../example/basic.en-US.tsx)

```tsx
import "@maple-design/ui-react/style";

const hues = [
  ["primary", "Primary"], ["success", "Success"], ["warning", "Warning"],
  ["danger", "Danger"], ["info", "Info"], ["gray", "Gray"],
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
                <div key={step} title={token} style={{ background: `var(${token})`, padding: 12 }}>
                  <span style={{ color: "#fff", textShadow: "0 0 2px rgba(0, 0, 0, 0.45)" }}>{step}</span>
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
