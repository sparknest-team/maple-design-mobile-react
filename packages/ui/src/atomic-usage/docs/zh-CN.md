# 原子布局示例

[查看完整示例源码](../example/basic.zh-CN.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

export default function AtomicUsageDemo() {
  const title = "仓库冷却系统滤芯与配件补货配送单";
  return (
    <section aria-label="紧凑配送列表行">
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
        <span className="mp-content-secondary" style={{ flexShrink: 0 }}>运输中</span>
      </div>
    </section>
  );
}
```
