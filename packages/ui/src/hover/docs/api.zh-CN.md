## API

从 `@maple-design/ui-react/hover` 导入 `Hover`、`HoverOverlay`（或 `Hover.Overlay`）与 `useHoverOverlay`。使用覆盖层时导入 `@maple-design/ui-react/hover/style`。

`Hover` 将指针悬停行为绑定到已有 HTML 元素上，请将 `children` 渲染函数提供的 `ref` 回调绑定至宿主元素。

### Hover Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 传入 CSS 样式表或 `(hovering) => void` 回调（必填）。样式映射在悬停期间临时覆盖宿主行内样式，移开后完整还原原值与 `!important` 优先级（同时包含简写与单项属性时均会精确还原）；传入回调时进入传 `true`、离开传 `false`，当处于悬停态的宿主元素被卸载或不再满足 `device` 限制时也会补发一次 `false`。 | `CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)` | - |
| `device` | 根据宿主所属文档的用户代理将悬停绑定限制在桌面端或移动端；省略时同时支持两端。 | `"desktop" \| "mobile"` | - |

### Hover Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | 渲染函数（必填），接收用于挂载到目标宿主 DOM 元素的 `ref` 绑定回调。 |

### HoverOverlay Props

`HoverOverlay` 与 `Hover.Overlay` 指向同一个装饰性 `<span>` 覆盖层，需放置在具有定位上下文（如 `position: relative`）的宿主元素内。可通过 `HoverOverlay.setPropsDefaults` 配置全局默认的 `hovering` 与 `focusing` 值。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `hovering` | 是否呈现指针悬停态遮罩视觉效果（与 `focusing` 独立控制）。 | `boolean` | `false` |
| `focusing` | 是否呈现键盘聚焦态遮罩视觉效果（与 `hovering` 独立控制）。 | `boolean` | `false` |

### HoverOverlay Methods

`ref`（类型 `HoverOverlayInstance`）指向装饰覆盖层原生 `HTMLSpanElement`。

### Hover Hooks

| API | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: Dispatch<SetStateAction<boolean>> }` | 返回悬停状态与更新回调，可分别直接传给 `HoverOverlay` 的 `hovering` 与 `Hover` 的 `value`（焦点状态独立管理）。 |
| `HoverOverlay.setPropsDefaults` | `(defaults: { hovering?: boolean; focusing?: boolean }) => void` | 配置 `HoverOverlay` 的默认属性值。 |

## Types

```ts
import {
  HoverOverlay,
  Hover,
  useHoverOverlay,
  type HoverHTMLElement,
  type HoverInstance,
  type HoverOverlayInstance,
  type HoverOverlayProps,
  type HoverProps,
  type HoverValue,
} from '@maple-design/ui-react'
```

```ts
export type HoverValue = | CSSProperties | Record<string, string | number | null | undefined> | ((hovering: boolean) => void)
export type HoverHTMLElement = HTMLElement
export type HoverInstance = InstanceType<typeof Hover>
export type HoverOverlayInstance = HTMLSpanElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-hover-overlay-focusing-opacity` | `0.12` | `opacity` |
| `--mp-hover-overlay-opacity` | `0.04` | `opacity` |
| `--mp-hover-transition-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-hover-overlay-focusing-opacity: 0.12;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
