## API

通过 `@maple-design/ui-react/form-details` 导入 `FormDetails`、`FormDetailsProps` 和 `FormDetailsInstance`。加载 `@maple-design/ui-react/form-details/style` 使用组件样式。

正在执行离场过渡动画的内容会立即向辅助技术隐藏，且可交互的辅助内容在退场期间自动置为 `inert` 不可操作；当所有内容清空并完成退出过渡后，根 DOM 节点会自动卸载移除。

### FormDetails Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `errorMessage` | 错误反馈消息文本，渲染时自动带有无障碍 `alert` 播报语义。 | `string` | `""` |

### FormDetails Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `extraMessage` | `ReactNode` | 附加辅助提示内容；当同时传入 `children` 时以 `children` 为准。 |
| `children` | `ReactNode` | 自定义附加辅助提示内容，优先级高于 `extraMessage`。 |

### FormDetails Methods

`ref`（类型 `FormDetailsInstance`）在根节点挂载期间指向原生 `HTMLDivElement`；内容清空并完成退场卸载后为 `null`。

## Types

```ts
import {
  FormDetails,
  type FormDetailsInstance,
  type FormDetailsProps,
} from '@maple-design/ui-react'
```

```ts
export type FormDetailsInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-form-details-error-message-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-form-details-extra-message-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-form-details-font-size` | `12px` | `font-size` |
| `--mp-form-details-margin-top` | `6px` | `margin-top` |
| `--mp-form-details-message-margin-right` | `4px` | `margin-inline-end` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-form-details-error-message-color: var(--mp-sys-color-content-danger);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
