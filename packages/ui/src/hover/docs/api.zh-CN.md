## Hover API

从 `@maple-design/ui-react/hover` 导入 `Hover`、`HoverOverlay`（或 `Hover.Overlay`）与 `useHoverOverlay`。使用覆盖层时导入 `@maple-design/ui-react/hover/style`。

`Hover` 将指针悬停行为绑定到已有 HTML 元素上，请将 `children` 渲染函数提供的 `ref` 回调绑定至宿主元素。

### Hover 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)` | - | 传入 CSS 样式表或 `(hovering) => void` 回调（必填）。样式映射在悬停期间临时覆盖宿主行内样式，移开后完整还原原值与 `!important` 优先级（同时包含简写与单项属性时均会精确还原）；传入回调时进入传 `true`、离开传 `false`，当处于悬停态的宿主元素被卸载或不再满足 `device` 限制时也会补发一次 `false`。 |
| `device` | `"desktop" \| "mobile"` | - | 根据宿主所属文档的用户代理将悬停绑定限制在桌面端或移动端；省略时同时支持两端。 |

### Hover 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | 渲染函数（必填），接收用于挂载到目标宿主 DOM 元素的 `ref` 绑定回调。 |

### HoverOverlay 属性

`HoverOverlay` 与 `Hover.Overlay` 指向同一个装饰性 `<span>` 覆盖层，需放置在具有定位上下文（如 `position: relative`）的宿主元素内。可通过 `HoverOverlay.setPropsDefaults` 配置全局默认的 `hovering` 与 `focusing` 值。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `hovering` | `boolean` | `false` | 是否呈现指针悬停态遮罩视觉效果（与 `focusing` 独立控制）。 |
| `focusing` | `boolean` | `false` | 是否呈现键盘聚焦态遮罩视觉效果（与 `hovering` 独立控制）。 |

### HoverOverlay 实例引用

`ref`（类型 `HoverOverlayInstance`）指向装饰覆盖层原生 `HTMLSpanElement`。

### Hook 与静态工具

| API | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: Dispatch<SetStateAction<boolean>> }` | 返回悬停状态与更新回调，可分别直接传给 `HoverOverlay` 的 `hovering` 与 `Hover` 的 `value`（焦点状态独立管理）。 |
| `HoverOverlay.setPropsDefaults` | `(defaults: { hovering?: boolean; focusing?: boolean }) => void` | 配置 `HoverOverlay` 的默认属性值。 |

### CSS 变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--mp-hover-overlay-opacity` | `0.04` | 悬停态覆盖层不透明度。 |
| `--mp-hover-overlay-focusing-opacity` | `0.12` | 聚焦态覆盖层不透明度。 |
| `--mp-hover-transition-duration` | `var(--mp-sys-motion-duration-fast)` | 覆盖层过渡动画时长。 |
