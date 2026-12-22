## API

从 `@maple-design/ui-react/ripple` 导入 `Ripple`、`useRippleRef` 及类型 `RippleProps`、`RippleDirectiveValue`、`RippleInstance`，并导入 `@maple-design/ui-react/ripple/style` 加载水波样式。`Ripple` 在已有 HTML 宿主上添加视觉反馈；可操作项请使用原生交互元素。通过全局 `Context.enableRipple` 可统一控制是否允许开始新的水波。

### Ripple Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `color` | 设置随后创建的水波颜色；未指定时由 `--mp-ripple-color` CSS 变量提供。 | `string` | - |
| `disabled` | 关闭该宿主的水波视觉效果，宿主自身的原生点击和键盘激活照常触发。 | `boolean` | `false` |

### Ripple Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | 必填渲染函数，接收需绑定到实际 HTML 宿主元素上的 `ref` 回调。 |

### Ripple Hooks

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | 返回直接绑定到 HTML 宿主元素的 `ref` 回调函数，支持与 `Ripple` 相同的 `color` 与 `disabled` 配置。 |

## Types

```ts
import {
  useRippleRef,
  Ripple,
  type RippleDirectiveValue,
  type RippleInstance,
  type RippleProps,
} from '@maple-design/ui-react'
```

```ts
export type RippleInstance = HTMLElement
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-ripple-color` | `currentColor` | `background-color` |
| `--mp-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` | `transition` |
| `--mp-ripple-expand-duration` | `200ms` | `transition` |
| `--mp-ripple-fade-duration` | `140ms` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-ripple-color: currentColor;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

expand-duration 控制 transform 扩散，cubic-bezier 是扩散曲线；fade-duration 控制 opacity 显现／消退（线性）。变量放在指令实际宿主上，由生成的波纹继承；color 选项优先于 ripple-color。两端默认值同为 200ms／140ms。

250ms 是最小展示与淡出后移除等待，不是视觉时长或整个生命周期。运行时读取实际波纹计算后的 duration/delay：淡出不早于创建+250ms 或激活+扩散时长的较晚者；删除等待 max(250ms, 消退时长)。600ms／800ms 覆写不再被截断。0ms／无样式仍保留清理下限，prefers-reduced-motion: reduce 隐藏装饰波纹而不改变宿主业务事件。扩散在创建／激活、消退在淡出开始时采样，不保证任意中途 CSS 改动或自定义 animation。

绑定值类型 `RippleDirectiveValue` 可从组件库根入口或 Ripple 入口导入，包含可选 `color` 和 `disabled`。颜色更新作用于之后创建的波纹；`disabled` 只关闭装饰，不禁用宿主交互。全局 `Context.enableRipple` 关闭时不创建新波纹，已有波纹按原生命周期结束。波纹显示期间会临时设置宿主裁切及必要的定位和层叠样式；最后一个波纹结束、禁用或卸载时恢复指令仍持有的样式，业务期间改写的值保留。坐标支持轴向缩放；旋转或倾斜变换不保证精确。
