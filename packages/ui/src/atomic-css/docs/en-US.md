# Atomic CSS

[Open the example source](../example/basic.en-US.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

const options = [
  { title: "Home delivery", detail: "Arrives Thursday" },
  { title: "Pickup point", detail: "Available Friday" },
];

export default function AtomicCssDemo() {
  return (
    <section aria-label="Delivery options">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))", gap: "var(--mp-sys-space-4)" }}>
        {options.map(({ title, detail }) => (
          <article key={title} className="mp-surface-raised mp-elevation--2" style={{ padding: "var(--mp-sys-space-6)", borderRadius: 8 }}>
            <h3 className="mp-content-primary" style={{ margin: 0 }}>{title}</h3>
            <p className="mp-content-secondary" style={{ marginBottom: 0 }}>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```
