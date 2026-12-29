语义颜色工具类统一带 `mp-` 前缀（桌面端 Cedar 为 `c-*`），底层映射到 `--mp-*` 与 `--mp-sys-color-*` 变量。完整 1–10 原始色阶见 [色板 Palette](/zh-CN/guide/style/palette/)。

### 引入

```ts
import "@maple-design/ui-react/utilities/style";
```

### 类名与变量映射规则

| 类名 | 映射变量 | 用途 |
| --- | --- | --- |
| `mp-primary` / `mp-success` / `mp-warning` / `mp-danger` / `mp-info` | `var(--mp-{hue}-6)` | 状态与品牌主文字色 |
| `mp-*-hover` / `mp-*-pressed` / `mp-*-disabled` | `var(--mp-{hue}-5 / 7 / 3)` | 悬停、按压与禁用色阶 |
| `mp-bg-primary` / `mp-bg-success` / `mp-bg-warning` / `mp-bg-danger` / `mp-bg-info` | `var(--mp-{hue}-1)` | 浅状态色承托背景 |
| `mp-content-primary` … `mp-content-decorative` / `mp-content-disabled` | `var(--mp-sys-color-content-*)` | 标题、正文、辅助说明、装饰与禁用文字色 |
| `mp-surface-muted` / `mp-fill-subtle` / `mp-fill-default` / `mp-fill-strong` | `var(--mp-sys-color-surface-muted)` / `var(--mp-sys-color-fill-*)` | 弱化块面与三级中性填充底色 |
| `mp-border-subtle` / `mp-border-default` / `mp-border-emphasis` / `mp-border-strong` | `var(--mp-sys-color-border-*)` | 四级语义描边颜色（需配合 `border-width` / `border-style`） |
| `mp-surface-page` / `mp-surface-default` / `mp-surface-raised` / `mp-surface-elevated` / `mp-surface-overlay` | `var(--mp-sys-color-surface-*)` | 页面底色、卡片表面与浮层抬升背景层级 |
