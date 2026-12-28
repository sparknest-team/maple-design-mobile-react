# 语义色

[查看完整示例源码](../example/basic.zh-CN.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

const statuses = ["primary", "success", "warning", "danger", "info"];
const roleGroups = [
  { kind: "content", roles: ["content-primary", "content-secondary", "content-tertiary", "content-decorative"] },
  { kind: "fill", roles: ["surface-muted", "fill-subtle", "fill-default", "fill-strong"] },
  { kind: "border", roles: ["border-subtle", "border-default", "border-emphasis", "border-strong"] },
  { kind: "surface", roles: ["surface-page", "surface-default", "surface-raised"] },
];

export default function ColorExample() {
  return (
    <section aria-label="语义色" style={{ display: "grid", gap: 12 }}>
      <h3>状态色</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {statuses.map(status => (
          <span key={status} className={`mp-${status} mp-bg-${status}`} style={{ padding: 8 }}>mp-{status}</span>
        ))}
      </div>
      <h3>文字、填充、边框与表面</h3>
      {roleGroups.map(({ kind, roles }) => (
        <div key={kind} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {roles.map(role => {
            const name = `mp-${role}`;
            return <span key={name} className={name} style={{
              padding: 8, border: kind === "border" ? "2px solid" : undefined,
            }}>{name}</span>;
          })}
        </div>
      ))}
    </section>
  );
}
```

[语义颜色参考](api.zh-CN.md)
