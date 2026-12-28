## API

从 `@maple-design/ui-react/ellipsis` 导入 `Ellipsis`，从 `@maple-design/ui-react/ellipsis/style` 导入样式。

### Ellipsis Props

提示气泡展示内容依次优先读取 `tooltipContent`、`tooltip.content`，最后回退为原始 `children`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `lineClamp` | 最大显示行数（不小于 `1` 的有限数值）；省略时默认为单行文本截断省略。 | `number \| string` | - |
| `expandTrigger` | 设为 `"click"` 时允许通过鼠标点击、键盘 `Enter` 或空格键切换展开与收起。 | `"click"` | - |
| `expand` | 受控控制文本是否完全展开。 | `boolean` | - |
| `defaultExpand` | 非受控模式下的初始展开状态。 | `boolean` | `false` |
| `tooltip` | 是否启用完整文本提示气泡，传入 `false` 关闭，或传入 `Tooltip` 配置对象。 | `boolean \| Omit<TooltipProps, "children">` | `true` |

### Ellipsis Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 需要进行省略截断展示的文本或节点内容。 |
| `tooltipContent` | `ReactNode` | 自定义提示气泡中展示的内容，优先级高于 `tooltip.content` 与 `children`。 |

### Ellipsis Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onExpandChange` | `(expanded: boolean) => void` | `expandTrigger="click"` 触发切换时调用，接收请求的目标展开状态。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 点击省略容器时触发；调用 `event.preventDefault()` 可阻止内置展开状态切换。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 按键按下时触发；调用 `event.preventDefault()` 可阻止 `Enter` 或空格触发的切换。 |

### Ellipsis Methods

`ref`（类型 `EllipsisInstance`）指向省略容器根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Ellipsis,
  type EllipsisExpandTrigger,
  type EllipsisInstance,
  type EllipsisProps,
} from '@maple-design/ui-react'
```

```ts
export type EllipsisExpandTrigger = "click"
export type EllipsisInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-ellipsis-color-focus` | `var(--mp-sys-color-action-primary)` | 组件样式 |
| `--mp-ellipsis-focus-offset` | `2px` | 组件样式 |
| `--mp-ellipsis-focus-width` | `2px` | 组件样式 |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-ellipsis-color-focus: var(--mp-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
