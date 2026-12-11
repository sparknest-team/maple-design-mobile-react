## TabBar API

从 `@maple-design/ui-react/tab-bar` 导入 `TabBar`（含 `TabBar.Item`）、具名组件 `TabBarItem` 及公开类型 `TabBarProps`、`TabBarItemProps`、`TabBarBeforeChange`、`TabBarVariant`、`TabBarInstance`、`TabBarItemInstance`（根入口与组件子入口均导出）。按需加载样式时导入 `@maple-design/ui-react/tab-bar/style`。

### TabBar 属性

`TabBar` 的 `ref`（类型 `TabBarInstance`）指向底层 `HTMLDivElement`。配置悬浮操作按钮（`fab`）时，偶数个选项居中摆放，奇数个选项摆放在阅读方向末端。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| number` | `undefined` | 受控激活项标识（`name` 或从 `0` 开始的序号）。 |
| `defaultValue` | `string \| number` | `0` | 非受控初始激活项标识。 |
| `variant` | `'standard' \| 'pill'` | `'standard'` | 底栏外观变体：标准底栏或胶囊高亮样式。 |
| `fixed` | `boolean` | `false` | 是否将底栏固定在视口底部。 |
| `placeholder` | `boolean` | `false` | `fixed` 开启时是否在原文档流预留与底栏实测高度一致的占位空间。 |
| `safeArea` | `boolean` | `false` | 是否叠加底部安全区内边距。 |
| `border` | `boolean` | `false` | 是否显示底栏顶部分隔边框线。 |
| `zIndex` | `number \| string` | - | 自定义底栏叠放层级。 |
| `activeColor` | `string` | - | 覆盖选中项的图标与文字颜色。 |
| `inactiveColor` | `string` | - | 覆盖未选中项的图标与文字颜色。 |
| `loading` | `boolean` | `false` | 外部受控加载开启时显示等待反馈并禁用所有选项切换。 |
| `beforeChange` | `TabBarBeforeChange \| readonly TabBarBeforeChange[]` | `undefined` | 切换守卫函数或函数数组，接收目标 `active` 标识；所有结果均为真值时才接受切换，后发起的切换请求会取代先发起的未完成请求。 |
| `fabProps` | `ButtonProps` | - | 透传给悬浮操作按钮（FAB）的 `Button` 属性。 |

### TabBar 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabBar.Item`（或 `TabBarItem`）子选项列表。 |
| `fab` | `ReactNode` | 悬浮操作按钮（FAB）内容节点。 |

### TabBar 事件回调

切换获准通过后，先执行 `onValueChange`，再执行 `onChange`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(active: string \| number) => void` | 切换获守卫接受后首先触发的值更新提议回调。 |
| `onChange` | `(active: string \| number) => void` | 切换获守卫接受后触发的变更通知，在 `onValueChange` 之后调用。 |
| `onGuardError` | `(error: unknown, target: string \| number) => void` | 当前有效切换请求中的 `beforeChange` 同步抛错或返回被拒绝的 Promise 时触发。 |
| `onFabClick` | `() => void` | 点击悬浮操作按钮（FAB）时触发。 |

### TabBar.Item 属性

`TabBar.Item`（同 `TabBarItem`）的选中状态通过原生按钮 `aria-pressed` 暴露，`ref`（类型 `TabBarItemInstance`）指向底层 `HTMLButtonElement`。数字和字符串类型的 `name` 被视为不同的独立标识。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string \| number` | - | 显式选项标识；省略时使用该项在栏内从 `0` 开始的位置序号。 |
| `label` | `string` | - | 选项显示的纯文本标签（传入 `children` 时被 `children` 替换）。 |
| `icon` | `string` | - | 已注册的内置图标名称。 |
| `badge` | `boolean \| BadgeProps` | `false` | 传 `true` 显示小红点，或传 `BadgeProps` 对象配置数字/文案徽标。 |
| `disabled` | `boolean` | `false` | 是否禁用当前单个选项。 |

### TabBar.Item 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | 自定义选项标签内容或基于 `{ active }` 渲染的函数，优先级高于 `label`。 |
| `renderIcon` | `ReactNode \| ((scope: { active: boolean }) => ReactNode)` | 自定义选项图标节点或基于 `{ active }` 渲染的函数，优先级高于 `icon`。 |

### TabBar.Item 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(value: string \| number) => void` | 点击激活该选项（包括点击当前已选中的选项）时触发，接收其 `name` 或位置序号。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-tab-bar-height` | `standard` 标准变体底栏高度。 |
| `--mp-tab-bar-variant-height` | `pill` 胶囊变体底栏高度。 |
| `--mp-tab-bar-z-index` | 底栏默认叠放层级。 |
| `--mp-tab-bar-background-color` | 底栏背景颜色。 |
| `--mp-tab-bar-border-color` | 底栏顶部分隔线颜色。 |
| `--mp-tab-bar-item-active-color` | 选中项文字与图标颜色。 |
| `--mp-tab-bar-item-inactive-color` | 未选中项文字与图标颜色。 |
| `--mp-tab-bar-item-variant-active-background-color` | `pill` 变体下选中项的高亮背景色。 |
| `--mp-tab-bar-item-font-size` | 选项标签字号。 |
| `--mp-tab-bar-item-icon-size` | 选项图标尺寸。 |
| `--mp-tab-bar-item-focus-color` | 选项键盘聚焦描边颜色。 |
