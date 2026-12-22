## API

从 `@maple-design/ui-react/safe-area` 导入 `SafeArea`、`setSafeAreaInsets` 及类型 `SafeAreaProps`、`SafeAreaInsets`、`SafeAreaEdge`、`SafeAreaInstance`，按需样式入口为 `@maple-design/ui-react/safe-area/style`。

### SafeArea Props

浮层按实际挂载位置继承安全区变量，可通过局部 `popupContainer` 将模拟安全区限制在指定区域内。移动端页面若需延伸到浏览器通过 `env(safe-area-inset-*)` 提供的物理避让区，请在 HTML 的 `viewport` 元标签中加入 `viewport-fit=cover`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `edges` | 为指定的物理边增加内边距；传入空数组 `[]` 时仅注入安全区 CSS 变量而不为当前元素添加内边距。 | `readonly ('top' \| 'right' \| 'bottom' \| 'left')[]` | `['top', 'right', 'bottom', 'left']` |
| `insets` | 局部安全区覆盖值（非负有限数值，单位为 CSS 像素）；省略的边继承外层或浏览器环境值，`0` 明确表示该边无需避让。 | `Partial<Record<'top' \| 'right' \| 'bottom' \| 'left', number>>` | - |
| `consume` | 是否对 DOM 后代将当前已使用的边安全区归零；设为 `false` 可让嵌套区域独立使用同一份安全区。 | `boolean` | `true` |
| `tag` | 渲染的包裹元素 HTML 标签名。 | `string` | `'div'` |

### SafeArea Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 安全区包裹容器内的子内容。 |

### SafeArea Static Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `SafeArea.setInsets` | `(insets: SafeAreaInsets \| null, target?: HTMLElement) => void` | 替换目标元素（默认为 `document.documentElement`）上的安全区覆盖值；省略的边会移除该目标对应覆盖，传 `null` 清除全部覆盖。所有数值在写入前统一校验。同具名导出的 `setSafeAreaInsets`。 |

### SafeArea Methods

通过 `ref`（类型 `SafeAreaInstance`）获取实际渲染的包裹元素 `HTMLElement`。

## Types

```ts
import {
  safeAreaEdges,
  setSafeAreaInsets,
  SafeArea,
  type SafeAreaEdge,
  type SafeAreaInsets,
  type SafeAreaInstance,
  type SafeAreaProps,
} from '@maple-design/ui-react'
```

## CSS Variables

这些是运行环境值，不要把它们写入 Firefly 品牌主题。品牌切换使用 ThemeProvider；App 适配使用 SafeArea，两者不互相清空。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-safe-area-bottom` | `env(safe-area-inset-bottom, 0px)` | `margin-bottom`, `padding-bottom` |
| `--mp-safe-area-left` | `env(safe-area-inset-left, 0px)` | `inset-inline-end`, `margin-left`, `padding-left`, `width` |
| `--mp-safe-area-right` | `env(safe-area-inset-right, 0px)` | `inset-inline-end`, `margin-right`, `padding-right`, `width` |
| `--mp-safe-area-top` | `env(safe-area-inset-top, 0px)` | `margin-top`, `padding-top` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-safe-area-bottom: env(safe-area-inset-bottom, 0px);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
