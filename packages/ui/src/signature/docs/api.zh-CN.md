## API

通过 `@maple-design/ui-react/signature` 导入 `Signature`、`SignatureProps`、`SignatureInstance` 和 `signatureProps`，并加载 `@maple-design/ui-react/signature/style` 使用组件样式。

### Signature Props

每一笔画由发起触摸的触点独占持有；该触点抬起或笔画取消时触发一次 `onEnd`（仅报告当次交互结束，导出笔迹需另行调用实例 `confirm()`）。通过 React `Activity` 暂停签名板时，正在进行的笔画会立即结束并保留已绘制笔迹，恢复后需重新触摸画布开始下一笔；暂停期间调用保存实例上的 `reset()` 时，画布会在恢复显示时先清空再接受新笔画。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `lineWidth` | 签名笔画线条宽度。 | `number \| string` | `2` |
| `strokeStyle` | 签名笔画线条颜色。 | `string` | `'currentColor'` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `dataUrlType` | `confirm()` 导出的图片格式：`'png'` 保留透明背景，`'jpg'` 填充白色背景导出 JPEG。 | `'png' \| 'jpg'` | `'png'` |

### Signature Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onStart` | `() => void` | 触点按下开始新笔画时触发。 |
| `onSigning` | `() => void` | 触点移动绘制笔画过程中持续触发。 |
| `onEnd` | `() => void` | 持有当前笔画的触点抬起、笔画被取消或绘制中被 `reset()` 中断时触发一次。 |

### Signature Methods

通过 `ref` 获取 `SignatureInstance`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `reset` | `() => void` | 清空已有签名；若当前有正在进行的笔画，会先清空画布再触发 `onEnd`。 |
| `confirm` | `() => string \| undefined` | 导出当前签名的图片 Data URL；空白画布返回空字符串 `''`，画布尚未挂载或不可用时返回 `undefined`。 |

## Types

```ts
import {
  Signature,
  type SignatureInstance,
  type SignatureProps,
} from '@maple-design/ui-react'
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-signature-background-color` | `var(--mp-sys-color-fill-default)` | `background` |
| `--mp-signature-border-color` | `transparent` | `border` |
| `--mp-signature-border-radius` | `4px` | `border-radius` |
| `--mp-signature-error-color` | `var(--mp-sys-color-status-danger)` | 组件样式 |
| `--mp-signature-height` | `200px` | `height` |
| `--mp-signature-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color` |
| `--mp-signature-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color` |
| `--mp-signature-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-signature-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-color` |
| `--mp-signature-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color` |
| `--mp-signature-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-color` |
| `--mp-signature-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color` |
| `--mp-signature-stroke-color` | `#333` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-signature-background-color: var(--mp-sys-color-fill-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
