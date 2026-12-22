## API

从 `@maple-design/ui-react/icon` 导入 `Icon` 与 `IconProvider`，从 `@maple-design/ui-react/icon/style` 导入组件样式。

`Icon` 渲染原生 `<span>` 并透传标准 HTML 与 ARIA 属性：独立传达语义信息的图标应设置 `role="img"` 并通过 `aria-label` 或 `aria-labelledby` 提供无障碍名称；按钮内部的纯装饰图标可设置 `aria-hidden="true"`，由外层按钮统一提供操作名称。

### Icon Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 短横线分隔的图标名称（如 `"check-circle"`），从最近的 `IconProvider` 注册表中解析；当同时传入 `children` 时以 `children` 为准，名称未注册时渲染为空 `<span>`。 | `string` | - |
| `size` | 图标尺寸；数字和纯数字字符串按像素处理，也支持任意 CSS 长度单位。 | `number \| string` | - |
| `color` | 图标颜色；内部使用 `currentColor` 的 SVG 会自动继承该颜色。 | `string` | - |
| `rotate` | 静态旋转角度（单位度）。 | `number` | - |
| `spin` | 是否开启持续旋转动画（遵循操作系统的 `prefers-reduced-motion` 减少动态效果设置）。 | `boolean` | `false` |
| `transition` | `name` 切换时的图标过渡动画时长（毫秒数字或数字字符串）。 | `number \| string` | `0` |
| `animationClass` | 自定义 `name` 切换过渡动画类名，替换默认切换类名。 | `string` | - |

### Icon Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 直接传入导入的 SVG 组件等自定义图形节点，优先级高于 `name`。 |

### Icon Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | 点击图标 `<span>` 或其实际 DOM 后代时触发；通过 Portal 渲染到外部其他容器的控件独立处理其自身点击。 |

### Icon Methods

`ref`（类型 `IconInstance`）指向图标根部原生 `HTMLSpanElement`。

### IconProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `icons` | 在后代作用域中生效的图标组件映射表（必填）；例如注册键 `IconCheckCircle` 或别名 `MIconCheckCircle` 均可匹配 `name="check-circle"`。 | `Readonly<Record<string, ComponentType>>` | - |
| `children` | 共享该图标注册表的子组件树。 | `ReactNode` | - |

## Types

```ts
import {
  Icon,
  IconProvider,
  type IconInstance,
  type IconProps,
} from '@maple-design/ui-react'
```

```ts
export type IconInstance = HTMLSpanElement
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-icon-size` | `inherit` | `font-size` |
| `--mp-icon-spin-duration` | `1s` | `animation` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-icon-size: inherit;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 prefers-reduced-motion: reduce：保留内容与状态反馈，关闭装饰性旋转、扫光和波纹。Icon 名称切换直接显示最新值并取消未结束阶段，CSS与JS时长保持一致；自定义动画类由调用方负责适配。自定义动画应遵循用户的减少动态效果偏好。
