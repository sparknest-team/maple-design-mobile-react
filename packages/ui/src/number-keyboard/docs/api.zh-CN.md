## API

通过 `@maple-design/ui-react/number-keyboard` 导入 `NumberKeyboard`、`NumberKeyboardProps`、`NumberKeyboardInstance` 和 `numberKeyboardProps`，并加载 `@maple-design/ui-react/number-keyboard/style` 使用组件样式。

### NumberKeyboard Props

初始化后修改 `defaultValue` 或 `defaultOpen` 会保留当前草稿和打开状态，后续外部更新请使用 `value` 和 `open`。空草稿执行删除时不发出编辑事件；额外按键只有其完整文本能放入 `maxLength` 时才会被接受。键盘开始关闭后，按键会停止接受输入或重复关闭，重新打开后可继续输入。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控输入文本。 | `string` | `undefined` |
| `defaultValue` | 非受控初始输入文本，仅初始化时读取。 | `string` | `''` |
| `open` | 受控控制底部键盘弹层显隐。 | `boolean` | `undefined` |
| `defaultOpen` | 非受控初始显隐状态，仅初始化时读取。 | `boolean` | `false` |
| `title` | 键盘顶部标题，同时可作为弹层无障碍名称。 | `string` | - |
| `theme` | 键盘布局主题；`'custom'` 布局在侧栏提供完成键。 | `'default' \| 'custom'` | `'default'` |
| `extraKey` | 左下角或底部额外按键配置，支持单个字符串或字符串数组。 | `string \| readonly string[]` | `''` |
| `maxLength` | 最大可输入字符长度；额外键仅在整段文本不超限时才会被插入。 | `number \| string` | `Infinity` |
| `randomKeyOrder` | 是否随机打乱 `0–9` 数字键排列顺序。 | `boolean` | `false` |
| `showDeleteKey` | 是否显示删除按键。 | `boolean` | `true` |
| `deleteButtonText` | 删除键自定义文本标签（未设置时显示退格图标）。 | `string` | - |
| `closeButtonText` | 完成/关闭按钮自定义文本标签。 | `string` | - |
| `hideOnClickOutside` | 点击键盘外部区域时是否收起键盘。 | `boolean` | `true` |
| `overlay` | 是否渲染底部弹层遮罩。 | `boolean` | - |
| `overlayClass` | 弹层遮罩附加类名。 | `string` | - |
| `overlayStyle` | 弹层遮罩内联样式。 | `CSSProperties` | - |
| `overlayClosable` | 点击遮罩时是否关闭键盘。 | `boolean` | `true` |
| `lockScroll` | 键盘打开期间是否锁定背景滚动。 | `boolean` | `true` |
| `escToClose` | 按下 Escape 时是否关闭键盘。 | `boolean` | `true` |
| `popupContainer` | 底部弹层挂载容器；传 `false` 时原地渲染。 | `string \| HTMLElement \| false` | - |
| `safeArea` | 是否开启底部安全区内边距适配。 | `boolean` | `true` |

### NumberKeyboard Events

接受有效按键编辑时，依次触发 `onChange`，随后触发 `onInput` 或 `onDelete`，最后触发 `onValueChange`。键盘关闭时先触发 `onClose`，再触发 `onBlur`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(value: string) => void` | 按键编辑被接受时首先触发，接收更新后的完整字符串。 |
| `onInput` | `(key: string) => void` | 输入数字键或额外键被接受时触发，接收本次按键字符。 |
| `onDelete` | `() => void` | 非空文本执行删除键时触发。 |
| `onValueChange` | `(value: string) => void` | 按键编辑完成后最后触发，接收更新后的完整字符串。 |
| `onOpenChange` | `(open: boolean) => void` | 键盘请求打开或关闭时触发。 |
| `onOpen` | `() => void` | 弹层开始进入过渡时触发。 |
| `onOpened` | `() => void` | 弹层进入过渡完成时触发。 |
| `onClose` | `() => void` | 键盘请求关闭并开始退场时触发，早于 `onBlur`。 |
| `onBlur` | `() => void` | 完成关闭动作或点击外部收起时在 `onClose` 之后触发。 |
| `onClosed` | `() => void` | 弹层退出过渡完成时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 顶层键盘收到未消费的 Escape 按键时触发。 |

### NumberKeyboard Methods

通过 `ref`（类型 `NumberKeyboardInstance`）获取键盘根容器 `HTMLDivElement`。

## Types

```ts
import {
  NumberKeyboard,
  type NumberKeyboardInstance,
  type NumberKeyboardProps,
  type NumberKeyboardTheme,
} from '@maple-design/ui-react'
```

```ts
export type NumberKeyboardTheme = "default" | "custom"
export type NumberKeyboardInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-number-keyboard-background-color` | `var(--mp-sys-color-surface-page)` | `background` |
| `--mp-number-keyboard-close-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-number-keyboard-close-font-size` | `var(--mp-font-size-lg, 16px)` | `font-size` |
| `--mp-number-keyboard-delete-icon-size` | `22px` | `font-size` |
| `--mp-number-keyboard-header-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-number-keyboard-header-font-size` | `var(--mp-font-size-md, 14px)` | `font-size` |
| `--mp-number-keyboard-header-height` | `34px` | `height` |
| `--mp-number-keyboard-key-color-active` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-number-keyboard-key-background-color` | `var(--mp-sys-color-fill-default)` | `background` |
| `--mp-number-keyboard-key-border-color` | `transparent` | `border` |
| `--mp-number-keyboard-key-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-number-keyboard-key-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-number-keyboard-key-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-number-keyboard-key-font-size` | `22px` | `font-size` |
| `--mp-number-keyboard-key-gap` | `6px` | `gap` |
| `--mp-number-keyboard-key-height` | `48px` | `height`, `min-height` |
| `--mp-number-keyboard-padding` | `6px` | `padding` |
| `--mp-number-keyboard-sidebar-width` | `25%` | `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-number-keyboard-background-color: var(--mp-sys-color-surface-page);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
