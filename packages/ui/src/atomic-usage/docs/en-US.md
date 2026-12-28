# Atomic layout examples

[Open the example source](../example/basic.en-US.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

export default function AtomicUsageDemo() {
  const title = "Replacement filters and accessories for the warehouse cooling system";
  return (
    <section aria-label="Compact delivery row">
      <div className="mp-surface-muted" style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--mp-sys-space-4)",
        padding: "var(--mp-sys-space-4)",
        maxWidth: 260,
      }}>
        <span className="mp-content-primary" title={title} style={{
          flex: 1,
          minWidth: 0,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>{title}</span>
        <span className="mp-content-secondary" style={{ flexShrink: 0 }}>In transit</span>
      </div>
    </section>
  );
}
```
