Maple 主题色阶以标准 CSS 颜色变量形式提供，前缀统一为 `--mp-*`。本页仅展示 Foundation 原始色阶；文字、填充、边框与表面背景等跨组件语义用法统一收敛在 [颜色 Color](/zh-CN/guide/style/color/) 与 [Design Token 与 CSS 变量](/zh-CN/guide/design-tokens/)。

暗色模式下色阶会随 `:root[maple-theme="dark"]` 或 `<ThemeProvider theme="dark">` 自动翻转映射。

### 引入

主题色阶变量随组件样式或全量样式自动加载：

```ts
import "@maple-design/ui-react/style";
```

### 功能色阶（1–10）

每个色阶变量保存完整的 CSS 颜色值（非裸 RGB 通道），可直接用于 `background`、`color`、`border-color` 或配合原生 `color-mix()` 计算半透明态：

```css
.badge-accent {
  color: var(--mp-primary-6);
  background: color-mix(in srgb, var(--mp-primary-6) 14%, transparent);
}
```

```tsx
const hues = ["primary", "success", "warning", "danger", "info", "gray"] as const;
const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export function SwatchGrid() {
  return (
    <div>
      {hues.map((hue) => (
        <div key={hue} style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
          {steps.map((step) => (
            <div key={step} style={{ height: 48, background: `var(--mp-${hue}-${step})` }}>
              {step}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
```
