# 语义色

[查看完整示例源码](../example/basic.zh-CN.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

const statuses = ["primary", "success", "warning", "danger", "info"];
const levels = [1, 2, 3, 4];

export default function ColorExample() {
  return (
    <section aria-label="语义色" style={{ display: "grid", gap: 12 }}>
      <h3>状态色</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {statuses.map(status => (
          <span key={status} className={`mp-${status} mp-bg-${status}`} style={{ padding: 8 }}>mp-{status}</span>
        ))}
      </div>
      <h3>文字、填充、边框与背景</h3>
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

[语义颜色参考](api.zh-CN.md)
