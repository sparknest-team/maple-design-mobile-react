## SafeArea API

从 `@maple-design/ui-react/safe-area` 导入 `SafeArea`、`setSafeAreaInsets` 及类型 `SafeAreaProps`、`SafeAreaInsets`、`SafeAreaEdge`、`SafeAreaInstance`，按需样式入口为 `@maple-design/ui-react/safe-area/style`。

### 属性

浮层按实际挂载位置继承安全区变量，可通过局部 `popupContainer` 将模拟安全区限制在指定区域内。移动端页面若需延伸到浏览器通过 `env(safe-area-inset-*)` 提供的物理避让区，请在 HTML 的 `viewport` 元标签中加入 `viewport-fit=cover`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `edges` | `readonly ('top' \| 'right' \| 'bottom' \| 'left')[]` | `['top', 'right', 'bottom', 'left']` | 为指定的物理边增加内边距；传入空数组 `[]` 时仅注入安全区 CSS 变量而不为当前元素添加内边距。 |
| `insets` | `Partial<Record<'top' \| 'right' \| 'bottom' \| 'left', number>>` | - | 局部安全区覆盖值（非负有限数值，单位为 CSS 像素）；省略的边继承外层或浏览器环境值，`0` 明确表示该边无需避让。 |
| `consume` | `boolean` | `true` | 是否对 DOM 后代将当前已使用的边安全区归零；设为 `false` 可让嵌套区域独立使用同一份安全区。 |
| `tag` | `string` | `'div'` | 渲染的包裹元素 HTML 标签名。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 安全区包裹容器内的子内容。 |

### 静态工具方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `SafeArea.setInsets` | `(insets: SafeAreaInsets \| null, target?: HTMLElement) => void` | 替换目标元素（默认为 `document.documentElement`）上的安全区覆盖值；省略的边会移除该目标对应覆盖，传 `null` 清除全部覆盖。所有数值在写入前统一校验。同具名导出的 `setSafeAreaInsets`。 |

### 实例引用

通过 `ref`（类型 `SafeAreaInstance`）获取实际渲染的包裹元素 `HTMLElement`。
