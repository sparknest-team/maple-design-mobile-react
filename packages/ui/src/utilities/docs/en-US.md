# Utility classes

The built-in semantic utility entry `@maple-design/ui-react/utilities/style` bundles `--mp-*` theme variables and elevation styles automatically (also included in full `@maple-design/ui-react/style`); full atomic layout and spacing classes are provided by `@maple-design/preset-unocss-react` or `@maple-design/preset-tailwindcss-react`.

## Corner radius and component shape boundaries

- **Custom layout containers**: Use atomic radius utilities or System radius tokens (`--mp-sys-radius-sm / md / lg / pill`).
- **Component defaults & brand skins**: Driven by theme presets (`Themes.default`, `Themes.firefly`) and public component radius tokens (`--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius`).
- **Per-instance geometry**: Use the component `shape` prop (`'default' | 'rounded' | 'pill' | 'circle'`) for bidirectional local overrides rather than overriding component shells with utility classes; `variant` controls surface hierarchy only.

[Open the example source](../example/basic.en-US.tsx)

```tsx
import "@maple-design/ui-react/utilities/style";

const statuses = ["primary", "success", "warning", "danger", "info"];
const contentRoles = ["content-primary", "content-secondary", "content-tertiary", "content-decorative"];
const surfaceRoles = ["surface-page", "surface-default", "surface-raised", "surface-muted"];

export default function UtilitiesExample() {
  return (
    <section aria-label="Utility classes">
      <h3>Color</h3>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {statuses.map(status => <span key={status} className={`mp-${status} mp-bg-${status}`}>mp-{status}</span>)}
      </div>
      {contentRoles.map(role => (
        <p key={role} className={`mp-${role} mp-fill-subtle`}>mp-{role} · mp-fill-subtle</p>
      ))}
      {surfaceRoles.map(role => <p key={role} className={`mp-${role}`}>mp-{role}</p>)}
      <h3>Spacing</h3>
      <div className="mp-fill-subtle" style={{ display: "flow-root" }}>
        <div className="mp-bg-primary" style={{ marginTop: 16, paddingInline: 8 }}>16px / 8px</div>
        <div className="mp-bg-primary" style={{ padding: 16 }}>16px</div>
        <div className="mp-bg-primary" style={{ margin: "8px 24px" }}>8px / 24px</div>
      </div>
      <h3>Flex layout</h3>
      <div className="mp-surface-muted" style={{ display: "flex", justifyContent: "space-between", padding: 8 }}>
        <span>Start</span><span>space-between</span><span className="mp-primary">End</span>
      </div>
      <h3>Corner radius</h3>
      {[4, 6, 8].map(radius => (
        <p key={radius} className="mp-surface-page" style={{ padding: 8, borderRadius: radius }}>{radius}px</p>
      ))}
    </section>
  );
}
```
