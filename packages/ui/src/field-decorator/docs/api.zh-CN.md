## FieldDecorator API

从 `@maple-design/ui-react/field-decorator` 导入 `FieldDecorator` 及相关类型，从 `@maple-design/ui-react/field-decorator/style` 导入样式。

`FieldDecorator` 为作为 `children` 传入的表单子控件提供统一的外壳边框、浮动提示标签、加载指示器及前后装饰节点；当前字段状态由子控件或外层表单传入。组合型控件可自行负责无障碍名称（例如 `Date` 将浮动标签仅作为视觉提示，由内部输入控件承载原生可访问名称与说明）；通用样式可通过 `--mp-field-*` CSS 变量定制，输入光标（caret）样式请直接设置在原生输入控件上。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tag` | `"div" \| "span"` | `"div"` | 外壳根元素渲染标签。 |
| `title` | `string` | - | 根元素原生悬浮提示文本（`title` 属性）。 |
| `id` | `string` | - | 将相同 `id` 同时传给原生子控件，使可见浮动标签与该子控件建立关联。 |
| `placeholder` | `string` | - | 浮动标签或占位提示文本。 |
| `hint` | `boolean` | `false` | 是否开启浮动提示标签模式。 |
| `hintCenter` | `boolean` | `true` | 未上浮时是否将提示标签垂直居中；多行输入字段建议设为 `false`。 |
| `value` | `unknown` | - | 用于判断浮动标签上浮与清空按钮显隐的当前字段值；数字 `0` 和布尔 `false` 视为有值，空数组 `[]`、空字符串 `""` 和 `null` / `undefined` 视为无值。 |
| `focused` | `boolean` | `false` | 子控件当前是否处于聚焦态（聚焦时浮动标签自动上浮）。 |
| `composing` | `boolean` | `false` | 子控件当前是否处于输入法组合输入态（组合期间浮动标签保持上浮）。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 字段外壳尺寸。 |
| `variant` | `"outline" \| "filled" \| "standard"` | `"outline"` | 字段外壳边框与背景变体。 |
| `line` | `boolean` | `true` | 是否显示边框或底部指示线。 |
| `disabled` | `boolean` | `false` | 是否呈现禁用态外观（原生控件自身的 `disabled` 与无障碍说明需设在实际控件上）。 |
| `readOnly` | `boolean` | `false` | 是否呈现只读态外观。 |
| `error` | `boolean` | `false` | 是否呈现错误态外观。 |
| `clearable` | `boolean` | `false` | 字段可编辑且有值时是否显示清空按钮。 |
| `loading` | `boolean` | `false` | 外壳是否处于加载忙碌状态（与子控件是否禁用相互独立）。 |
| `loadingMode` | `"default" \| "line"` | `"default"` | 加载提示样式：`"default"` 显示行内图标指示器，`"line"` 在控件底部显示进度线。 |
| `textColor` | `string` | - | 自定义字段文字颜色。 |
| `focusColor` | `string` | - | 自定义聚焦态边框/指示线颜色。 |
| `blurColor` | `string` | - | 自定义未聚焦态边框/指示线颜色。 |
| `cursor` | `CSSProperties["cursor"]` | - | 自定义字段外壳鼠标指针样式。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被包裹的原生或复合表单控件。 |
| `prefix` | `ReactNode` | 控件前置装饰内容。 |
| `suffix` | `ReactNode` | 控件后置装饰内容。 |
| `loadingIcon` | `ReactNode` | `loadingMode="default"` 时的自定义加载图标。 |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | 自定义清空按钮渲染函数；将 `scope.buttonProps` 展开到自定义按钮上可保留无障碍名称、焦点保持及点击清空行为。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | 点击清空按钮时触发，通知调用方清空字段值。 |

### 实例引用

`ref`（类型 `FieldDecoratorInstance`）指向外壳根部原生 `HTMLElement`（`HTMLDivElement` 或 `HTMLSpanElement`）。
