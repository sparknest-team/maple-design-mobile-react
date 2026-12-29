# 工具类

内置语义工具类入口 `@maple-design/ui-react/utilities/style` 已自带 `--mp-*` 主题变量与海拔样式（全量 `@maple-design/ui-react/style` 亦已包含）；完整布局与间距原子类由 `@maple-design/preset-unocss-react` 或 `@maple-design/preset-tailwindcss-react` 提供。

## 圆角与组件几何职责边界

- **自定义布局节点**：使用圆角原子类或 System 圆角变量（`--mp-sys-radius-sm / md / lg / pill`）。
- **组件默认圆角与品牌皮肤**：由主题预设（如 `Themes.default`、`Themes.firefly`）与组件公开圆角变量（`--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius`）统一驱动。
- **单实例几何覆写**：使用组件 `shape` 属性（`'default' | 'rounded' | 'pill' | 'circle'`）表达双向局部几何形态，不要通过工具类强行覆盖组件外轮廓；`variant` 仅负责视觉填充与描边层级。

[查看完整示例源码](../example/basic.zh-CN.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

const statuses = ["primary", "success", "warning", "danger", "info"];
const contentRoles = ["content-primary", "content-secondary", "content-tertiary", "content-decorative"];
const surfaceRoles = ["surface-page", "surface-default", "surface-raised", "surface-muted"];

export default function UtilitiesExample() {
  return (
    <section aria-label="工具类">
      <h3>颜色</h3>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {statuses.map(status => <span key={status} className={`mp-${status} mp-bg-${status}`}>mp-{status}</span>)}
      </div>
      {contentRoles.map(role => (
        <p key={role} className={`mp-${role} mp-fill-subtle`}>mp-{role} · mp-fill-subtle</p>
      ))}
      {surfaceRoles.map(role => <p key={role} className={`mp-${role}`}>mp-{role}</p>)}
      <h3>间距</h3>
      <div className="mp-fill-subtle" style={{ display: "flow-root" }}>
        <div className="mp-bg-primary" style={{ marginTop: 16, paddingInline: 8 }}>16px / 8px</div>
        <div className="mp-bg-primary" style={{ padding: 16 }}>16px</div>
        <div className="mp-bg-primary" style={{ margin: "8px 24px" }}>8px / 24px</div>
      </div>
      <h3>弹性布局</h3>
      <div className="mp-surface-muted" style={{ display: "flex", justifyContent: "space-between", padding: 8 }}>
        <span>起点</span><span>space-between</span><span className="mp-primary">终点</span>
      </div>
      <h3>圆角</h3>
      {[4, 6, 8].map(radius => (
        <p key={radius} className="mp-surface-page" style={{ padding: 8, borderRadius: radius }}>{radius}px</p>
      ))}
    </section>
  );
}
```
