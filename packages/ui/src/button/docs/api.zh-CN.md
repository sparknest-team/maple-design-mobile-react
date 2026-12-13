## API

从 `@maple-design/ui-react/button` 导入 `Button`、`ButtonGroup`（或 `Button.Group`）及类型，从 `@maple-design/ui-react/button/style` 导入样式。

### Button 属性

原生 ARIA 属性（如 `aria-label`、`aria-labelledby`、`aria-busy`）透传至根元素；纯图标按钮需提供可访问名称，内部 `loading` 为 `true` 时自动标记 `aria-busy="true"`。禁用或加载状态下会阻止激活，并在 `component="a"` 时移除生效的 `href`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | `"default"` | 八种语义色状态；省略时优先继承外层 `ButtonGroup`，否则回退为 `"default"`。 |
| `variant` | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` | 表面视觉变体；省略时优先继承 `ButtonGroup`，否则回退为 `"outline"`。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 按钮尺寸，依次从 `Button`、`ButtonGroup`、全局配置读取，最后回退为 `"md"`。 |
| `component` | `"button" \| "a"` | `"button"` | 渲染的根元素标签；导航场景使用 `component="a"` 配合 `href`。 |
| `htmlType` | `"button" \| "submit" \| "reset"` | `"button"` | `component="button"` 时原生按钮的 `type` 属性。 |
| `form` | `string` | - | 提交按钮通过表单 `id` 关联外部 `<form>` 元素。 |
| `formAction` | `ButtonHTMLAttributes<HTMLButtonElement>["formAction"]` | - | 覆盖该按钮提交时调用的表单操作（在 React 19 中支持传入函数）。 |
| `shape` | `"default" \| "rounded" \| "pill" \| "circle"` | `"default"` | 按钮圆角形态；省略时优先继承 `ButtonGroup`，否则回退为 `"default"`。 |
| `block` | `boolean` | `false` | 是否撑满父容器可用宽度。 |
| `disabled` | `boolean` | - | 阻止交互激活；省略时继承 `ButtonGroup`，显式传 `false` 可覆盖组的禁用状态。原生按钮同时遵循外层 `fieldset` 禁用规则（含首个 `legend` 的原生例外）。 |
| `loading` | `boolean` | `false` | 显示等待反馈并阻止激活；加载状态由调用方管理。 |
| `loadingMode` | `"default" \| "fill" \| "line"` | `"default"` | 加载展示模式：`"default"` 显示行内指示器，`"fill"` 遮盖按钮（仍保留无障碍可访问名称），`"line"` 显示底部进度线。 |
| `loadingType` | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` | 旋转指示器图形类型。 |
| `loadingSize` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | - | 加载指示器尺寸（尺寸名或像素数值），默认随按钮尺寸变化。 |
| `loadingColor` | `string` | `"currentColor"` | 加载指示器颜色（`"line"` 模式仅读取该颜色）。 |
| `stacked` | `boolean` | - | 是否将图标置于文案上方纵向排列（省略时可继承 `ButtonGroup`）。 |
| `color` | `string` | - | 自定义按钮外观底色（省略时可继承 `ButtonGroup`）。 |
| `textColor` | `string` | - | 自定义按钮文字颜色（省略时可继承 `ButtonGroup`）。 |
| `elevation` | `boolean \| number` | `false` | 用于 `"default"` 变体的阴影层级：`true` 等同于 `1` 级，数字会取整并限制在 `0`–`24` 级；组内按钮由 `ButtonGroup` 统一管理阴影。 |
| `ripple` | `boolean` | `true` | 是否开启点击水波纹反馈。 |
| `focusable` | `boolean` | `true` | 是否允许键盘焦点停留；设为 `false` 时从顺序 `Tab` 导航中移除。 |
| `autofocus` | `boolean` | `false` | 挂载时请求初始焦点（同原生 `autoFocus`）。 |

### Button 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode` | 按钮图标节点。 |
| `children` | `ReactNode` | 按钮主体文本或自定义子节点。 |

### Button 事件回调

原生事件处理器均绑定在实际渲染的 `<button>` 或 `<a>` 元素上。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 原生激活时触发；回调返回值不会自动切换 `loading`。若回调返回被拒绝的 Promise，按钮通过所属浏览器窗口报告异常。在捕获或冒泡回调内同步再次触发同一按钮点击时，按钮仅激活一次，提交按钮也仅提交一次。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 按下键盘按键时触发。 |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 指针按下时触发。 |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 触屏开始触摸时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 元素获得焦点时触发。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 元素失去焦点时触发。 |

### Button 实例引用

`ref`（类型 `ButtonInstance`）指向底层渲染的原生 `HTMLButtonElement` 或 `HTMLAnchorElement`。

### ButtonGroup 属性

`ButtonGroup` 与 `Button.Group` 指向同一组件。根节点默认带有 `role="group"`，可通过 `aria-label` 或 `aria-labelledby` 为按钮组命名。组内直接相邻的按钮节点会自动应用合并边框外观，子按钮显式传入的属性优先于组配置。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | `"default"` | 组内子按钮默认继承的语义色状态。 |
| `variant` | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` | 组内子按钮默认继承的视觉变体。 |
| `shape` | `"default" \| "rounded" \| "pill"` | `"default"` | 组内子按钮默认继承的圆角形态。 |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - | 组内子按钮默认继承的尺寸；省略时继续继承全局配置。 |
| `color` | `string` | - | 组内子按钮默认继承的外观底色。 |
| `textColor` | `string` | - | 组内子按钮默认继承的文字颜色。 |
| `disabled` | `boolean` | `false` | 组内子按钮的默认禁用状态。 |
| `stacked` | `boolean` | `false` | 组内子按钮的默认图标堆叠布局状态。 |
| `vertical` | `boolean` | `false` | 是否将直属子按钮改为纵向排列。 |
| `elevation` | `boolean \| number` | `false` | 为启用态 `"default"` 变体按钮组统一设置整体阴影层级。 |

### ButtonGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内排列的 `Button` 子节点。 |

### ButtonGroup 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 子按钮激活点击沿 React 事件树冒泡至按钮组时触发。 |

### ButtonGroup 实例引用

`ref`（类型 `ButtonGroupInstance`）指向按钮组原生 `HTMLDivElement`，并附带只读属性 `buttonGroupProvider` 用于读取当前生效的组配置快照。
