## API

从 `@maple-design/ui-react/avatar` 导入 `Avatar` 与 `AvatarGroup`，从 `@maple-design/ui-react/avatar/style` 导入样式。

### Avatar Props

未提供 `imageUrl` 且未设置 `resolveUrl` 时，可通过 `children` 提供文字缩写或自定义图像；提供 `imageUrl` 或 `resolveUrl` 时，加载期间优先展示 `loading` 图片（未设置时回退为 `children` 或内置占位图标），加载失败后优先展示 `errorContent`（未设置时使用 `error` 图片或内置失败图标）。

接入私有对象存储（OSS / S3 / MinIO 临时签名头像地址）时，`imageUrl` 保持纯字符串：若已有短期签名 `imageUrl` 则首屏直出（零额外请求），仅在 403 过期触发图片 `onError` 时自动调用 `resolveUrl({ src })` 单次刷新重试，刷新仍失败才进入错误回退态并触发 `onError`；若未传初始 `imageUrl`（业务仅保存用户头像 `fileKey`）但传入了 `resolveUrl`，组件先展示加载占位并在挂载时（开启 `lazy` 时待 `IntersectionObserver` 进入视口后）调用 `resolveUrl({ src: undefined })` 按需解析头像地址。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `imageUrl` | 主头像图片地址。切换地址后会重新计算加载状态。 | `string` | - |
| `resolveUrl` | 按需获取或 403 过期单次刷新动态签名头像地址；未传 `imageUrl` 时在挂载（或 `lazy` 进入视口）时自动调用 `resolveUrl({ src: undefined })`。 | `(context: { src?: string }) => string \| undefined \| Promise<string \| undefined>` | - |
| `alt` | 图片无障碍替代文本。 | `string` | `""` |
| `objectFit` | 图片填充方式。 | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` |
| `lazy` | 是否延迟加载视口外的图片。 | `boolean` | `false` |
| `loading` | 主图片加载期间展示的占位图片地址。 | `string` | - |
| `error` | 主图片加载失败时展示的回退图片地址。 | `string` | - |
| `shape` | 头像形状（在 `AvatarGroup` 内优先继承组配置）。 | `"circle" \| "square"` | `"circle"` |
| `size` | 头像宽高；数字按像素处理，字符串为 CSS 长度（在 `AvatarGroup` 内优先继承组配置）。 | `number \| string` | - |
| `autoFixFontSize` | 文字内容超出头像宽度时是否自动缩放字号（在 `AvatarGroup` 内优先继承组配置）。 | `boolean` | `true` |
| `color` | 头像背景颜色。 | `string` | - |
| `bordered` | 是否显示外描边。 | `boolean` | `false` |
| `borderColor` | 外描边颜色。 | `string` | - |
| `hoverable` | 是否启用悬停放大反馈。 | `boolean` | `false` |
| `triggerType` | `triggerIcon` 交互入口展示形式（角标按钮或遮罩覆盖层）。传入装饰性图标时可通过键盘 `Enter` 或空格激活头像；传入内嵌交互控件时保留该控件自身的键盘行为。 | `"button" \| "overlay"` | `"button"` |
| `triggerIconStyle` | 交互图标容器的自定义行内样式。 | `CSSProperties` | - |
| `triggerAriaLabel` | 交互入口的可访问名称。 | `string` | - |

### Avatar Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 无 `imageUrl` 时作为头像主体内容（如缩写文字），有 `imageUrl` 且未传 `loading` 时作为加载中占位内容。 |
| `errorContent` | `ReactNode` | 主图片加载失败时的自定义回退节点，优先级高于 `error` 图片地址。 |
| `triggerIcon` | `ReactNode` | 头像上的编辑/上传等交互图标或内嵌控件。 |

### Avatar Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onLoad` | `() => void` | 主图片加载完成时触发；React 水合前已完成加载的 SSR 图片也会触发一次成功通知。 |
| `onError` | `() => void` | 主图片加载失败时触发。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击头像或其实际 DOM 子树时触发（渲染到外部独立 Portal 容器的操作自行处理其事件）。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 在头像或其实际 DOM 子树内按下按键时触发。 |

### Avatar Methods

`ref`（类型 `AvatarInstance`）指向头像根部原生 `HTMLDivElement`。

### AvatarGroup Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `shape` | 统一设置组内子头像的形状。 | `"circle" \| "square"` | `"circle"` |
| `size` | 统一设置组内子头像的宽高；数字按像素处理。 | `number \| string` | - |
| `autoFixFontSize` | 统一设置组内子头像是否自动缩放文字。 | `boolean` | `true` |
| `maxCount` | 最多直接展示的头像数量，`0` 表示不限制；超出部分汇总为 `+N` 触发头像并在 `Popover` 中展示。 | `number` | `0` |
| `maxStyle` | `+N` 汇总头像的自定义行内样式。 | `CSSProperties` | - |
| `maxPopoverProps` | 透传给溢出汇总 `Popover` 的配置项。 | `Omit<PopoverProps, "children" \| "content" \| "renderReference">` | - |
| `offset` | 相邻头像之间的重叠偏移量。 | `number \| string` | - |
| `vertical` | 是否改为纵向堆叠排列。 | `boolean` | `false` |
| `zIndexAscend` | 头像堆叠层级是否按排列顺序递增（默认前项在上）。 | `boolean` | `false` |

### AvatarGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内 `Avatar` 子节点列表。 |

### AvatarGroup Methods

`ref`（类型 `AvatarGroupInstance`）指向头像组根部原生 `HTMLDivElement`。

## Types

```ts
import {
  avatarObjectFits,
  AvatarGroup,
  Avatar,
  type AvatarGroupInstance,
  type AvatarGroupProps,
  type AvatarInstance,
  type AvatarProps,
  type AvatarShape,
} from '@maple-design/ui-react'
```

```ts
export type AvatarInstance = HTMLDivElement
export type AvatarGroupInstance = HTMLDivElement
```

## CSS Variables

文字、汇总数量和按钮式触发图标默认使用主要内容色；描边跟随容器表面；只有深色交互遮罩上的图标使用 `content-on-dark`。头像背景的 `fill-4`、按钮背景与 hover 阶梯、黑色半透明遮罩保留为组件视觉值。使用 `color` 属性覆盖头像背景时，应同步检查文字对比度，必要时覆盖 `text-color`。Maple 暗色主题背景仍采用组件专属的 `#303030`。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-avatar-background-color` | `var(--mp-sys-color-fill-strong)` | `background-color` |
| `--mp-avatar-border-color` | `var(--mp-sys-color-surface-default)` | `border` |
| `--mp-avatar-border-width` | `2px` | `border` |
| `--mp-avatar-circle-border-radius` | `50%` | `border-radius` |
| `--mp-avatar-font-size-max-count` | `20px` | `font-size` |
| `--mp-avatar-font-size-text` | `20px` | `font-size` |
| `--mp-avatar-font-weight-text` | `500` | `font-weight` |
| `--mp-avatar-group-item-border` | `var(--mp-sys-color-surface-default)` | `border` |
| `--mp-avatar-group-item-border-width` | `2px` | `border` |
| `--mp-avatar-group-offset` | `-10px` | `margin-block-start`, `margin-inline-start` |
| `--mp-avatar-group-popover-item-spacing` | `8px` | `gap` |
| `--mp-avatar-hover-transform` | `scale(1.1)` | `transform` |
| `--mp-avatar-max-count-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-avatar-motion-duration` | `0.2s` | `transition` |
| `--mp-avatar-size-default` | `40px` | `height`, `width` |
| `--mp-avatar-size-trigger-button` | `20px` | `height`, `width` |
| `--mp-avatar-size-trigger-icon` | `12px` | `font-size` |
| `--mp-avatar-spacing-trigger-button-bottom` | `4px` | `bottom` |
| `--mp-avatar-spacing-trigger-button-right` | `4px` | `inset-inline-end` |
| `--mp-avatar-square-border-radius` | `4px` | `border-radius` |
| `--mp-avatar-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-avatar-text-padding-inline` | `4px` | `padding-inline` |
| `--mp-avatar-trigger-button-background-color` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-avatar-trigger-button-background-color-hover` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-avatar-trigger-button-border-radius` | `50%` | `border-radius` |
| `--mp-avatar-trigger-icon-button` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-avatar-trigger-overlay-background-color` | `color-mix(in srgb, var(--mp-color-black) 60%, transparent)` | `background-color` |
| `--mp-avatar-trigger-overlay-font-size` | `16px` | `font-size` |
| `--mp-avatar-trigger-overlay-icon` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-avatar-z-index-overlay` | `0` | `z-index` |
| `--mp-avatar-z-index-overlay-hover` | `2` | `z-index` |
| `--mp-avatar-z-index-trigger` | `1` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-avatar-border-color: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 减少动态效果

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；插槽内自定义动画由应用自行控制。
