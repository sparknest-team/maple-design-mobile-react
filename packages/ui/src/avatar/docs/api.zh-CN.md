## 头像 API

从 `@maple-design/ui-react/avatar` 导入 `Avatar` 与 `AvatarGroup`，从 `@maple-design/ui-react/avatar/style` 导入样式。

### Avatar 属性

未提供 `imageUrl` 时，可通过 `children` 提供文字缩写或自定义图像；提供 `imageUrl` 时，加载期间优先展示 `loading` 图片（未设置时回退为 `children` 或内置占位图标），加载失败后优先展示 `errorContent`（未设置时使用 `error` 图片或内置失败图标）。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `imageUrl` | `string` | - | 主头像图片地址。切换地址后会重新计算加载状态。 |
| `alt` | `string` | `""` | 图片无障碍替代文本。 |
| `objectFit` | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` | 图片填充方式。 |
| `lazy` | `boolean` | `false` | 是否延迟加载视口外的图片。 |
| `loading` | `string` | - | 主图片加载期间展示的占位图片地址。 |
| `error` | `string` | - | 主图片加载失败时展示的回退图片地址。 |
| `shape` | `"circle" \| "square"` | `"circle"` | 头像形状（在 `AvatarGroup` 内优先继承组配置）。 |
| `size` | `number \| string` | - | 头像宽高；数字按像素处理，字符串为 CSS 长度（在 `AvatarGroup` 内优先继承组配置）。 |
| `autoFixFontSize` | `boolean` | `true` | 文字内容超出头像宽度时是否自动缩放字号（在 `AvatarGroup` 内优先继承组配置）。 |
| `color` | `string` | - | 头像背景颜色。 |
| `bordered` | `boolean` | `false` | 是否显示外描边。 |
| `borderColor` | `string` | - | 外描边颜色。 |
| `hoverable` | `boolean` | `false` | 是否启用悬停放大反馈。 |
| `triggerType` | `"button" \| "overlay"` | `"button"` | `triggerIcon` 交互入口展示形式（角标按钮或遮罩覆盖层）。传入装饰性图标时可通过键盘 `Enter` 或空格激活头像；传入内嵌交互控件时保留该控件自身的键盘行为。 |
| `triggerIconStyle` | `CSSProperties` | - | 交互图标容器的自定义行内样式。 |
| `triggerAriaLabel` | `string` | - | 交互入口的可访问名称。 |

### Avatar 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 无 `imageUrl` 时作为头像主体内容（如缩写文字），有 `imageUrl` 且未传 `loading` 时作为加载中占位内容。 |
| `errorContent` | `ReactNode` | 主图片加载失败时的自定义回退节点，优先级高于 `error` 图片地址。 |
| `triggerIcon` | `ReactNode` | 头像上的编辑/上传等交互图标或内嵌控件。 |

### Avatar 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onLoad` | `() => void` | 主图片加载完成时触发；React 水合前已完成加载的 SSR 图片也会触发一次成功通知。 |
| `onError` | `() => void` | 主图片加载失败时触发。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击头像或其实际 DOM 子树时触发（渲染到外部独立 Portal 容器的操作自行处理其事件）。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 在头像或其实际 DOM 子树内按下按键时触发。 |

### Avatar 实例引用

`ref`（类型 `AvatarInstance`）指向头像根部原生 `HTMLDivElement`。

### AvatarGroup 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `shape` | `"circle" \| "square"` | `"circle"` | 统一设置组内子头像的形状。 |
| `size` | `number \| string` | - | 统一设置组内子头像的宽高；数字按像素处理。 |
| `autoFixFontSize` | `boolean` | `true` | 统一设置组内子头像是否自动缩放文字。 |
| `maxCount` | `number` | `0` | 最多直接展示的头像数量，`0` 表示不限制；超出部分汇总为 `+N` 触发头像并在 `Popover` 中展示。 |
| `maxStyle` | `CSSProperties` | - | `+N` 汇总头像的自定义行内样式。 |
| `maxPopoverProps` | `Omit<PopoverProps, "children" \| "content" \| "renderReference">` | - | 透传给溢出汇总 `Popover` 的配置项。 |
| `offset` | `number \| string` | - | 相邻头像之间的重叠偏移量。 |
| `vertical` | `boolean` | `false` | 是否改为纵向堆叠排列。 |
| `zIndexAscend` | `boolean` | `false` | 头像堆叠层级是否按排列顺序递增（默认前项在上）。 |

### AvatarGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内 `Avatar` 子节点列表。 |

### AvatarGroup 实例引用

`ref`（类型 `AvatarGroupInstance`）指向头像组根部原生 `HTMLDivElement`。
