## API

从 `@maple-design/ui-react/cell` 导入 `Cell` 及公开类型。按需加载样式时导入 `@maple-design/ui-react/cell/style`。

### Cell Props

根元素设置 `role="button"` 时由根元素直接接管激活交互，配合 `tabIndex={0}` 可使根元素支持键盘聚焦；否则开启 `clickable`（或省略 `clickable` 但开启 `ripple`）时由内部操作按钮承载聚焦与 `Enter` / 空格激活。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `title` | 单元格纯文本标题；传入 `children` 时会被 `children` 替换，同时仍保留描述区域。 | `string` | - |
| `description` | 标题下方的纯文本辅助描述；传入 `descriptionContent` 时以 `descriptionContent` 为准。 | `string` | - |
| `icon` | 前置已注册图标名称；传入 `iconContent` 时以 `iconContent` 为准。 | `string` | - |
| `iconClass` | 图标包装容器类名。 | `string` | - |
| `titleClass` | 标题包装容器类名。 | `string` | - |
| `descriptionClass` | 描述包装容器类名。 | `string` | - |
| `extraClass` | 尾部附加区域包装容器类名。 | `string` | - |
| `border` | 是否显示底部分隔线。 | `boolean` | `false` |
| `borderOffset` | 底部分隔线左右两侧内缩偏移；数字按像素处理，也支持 CSS 长度字符串。 | `number \| string` | - |
| `clickable` | 是否启用可聚焦的主操作区；省略时若 `ripple` 为 `true` 也会自动开启主操作区。 | `boolean` | - |
| `ripple` | 是否启用点击水波纹反馈。 | `boolean` | `false` |
| `actionAriaLabel` | 内部操作按钮的可访问名称；省略时回退读取根元素的 `aria-label`。 | `string` | - |

### Cell Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义主体标题区内容，替换 `title` 并保留描述区域。 |
| `descriptionContent` | `ReactNode` | 自定义描述区 React 节点，优先级高于 `description`。 |
| `iconContent` | `ReactNode` | 自定义前置图标节点，优先级高于 `icon`。 |
| `extra` | `ReactNode` | 位于主操作区之外的尾部内容；若尾部内嵌控件需独立响应点击，请阻止其点击事件冒泡。 |

### Cell Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 单元格激活或点击时触发；`Enter` 和空格键可激活已聚焦的主操作区。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 在键盘激活逻辑之前执行；调用 `event.preventDefault()` 可取消当次按键触发的点击。 |

### Cell Methods

`ref`（类型 `CellInstance`）指向单元格根部原生 `HTMLDivElement`。

## Types

```ts
import {
  Cell,
  type CellEmits,
  type CellInstance,
  type CellProps,
  type CellSlots,
} from '@maple-design/ui-react'
```

| 类型 | 说明 |
| --- | --- |
| `CellProps` | `Cell` 组件完整属性类型。 |
| `CellSlots` | `Cell` 自定义内容渲染属性集合类型。 |
| `CellEmits` | `Cell` 事件签名映射类型。 |
| `CellInstance` | 单元格根元素引用类型（`HTMLDivElement`）。 |

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制.

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-cell-border-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-cell-border-left` | `16px` | `left` |
| `--mp-cell-border-right` | `16px` | `right` |
| `--mp-cell-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-cell-description-color` | `rgba(0, 0, 0, 0.6)` | `color` |
| `--mp-cell-description-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-cell-description-margin-top` | `4px` | `margin-top` |
| `--mp-cell-extra-left` | `8px` | `margin-inline-start` |
| `--mp-cell-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-cell-icon-right` | `8px` | `margin-inline-end` |
| `--mp-cell-min-height` | `40px` | `min-height` |
| `--mp-cell-padding` | `10px 16px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-cell-border-color: var(--mp-sys-color-border-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
