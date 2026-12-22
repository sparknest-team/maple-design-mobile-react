## API

从 `@maple-design/ui-react/count-to` 导入 `CountTo`、`CountToProps` 和 `CountToInstance`。样式入口为 `@maple-design/ui-react/count-to/style`。

### CountTo Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `from` | 计数起始数值（支持数字或数值字符串）。 | `number \| string` | `0` |
| `to` | 计数目标数值（支持数字或数值字符串）。 | `number \| string` | `0` |
| `duration` | 计数动画持续时长（单位 ms，支持数字或数值字符串）。 | `number \| string` | `2000` |
| `precision` | 显示数值保留的小数精度；按向下取整（floor）处理，支持负精度。 | `number \| string` | `0` |
| `autoStart` | 初始化及调用 `reset()` 后是否自动开始播放动画。 | `boolean` | `true` |
| `timingFunction` | 自定义动画缓动函数，接收 `[0, 1]` 的播放进度。 | `(progress: number) => number` | - |

### CountTo Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(scope: { value: number }) => ReactNode` | 自定义数值渲染函数，接收已按 `precision` 处理精度后的当前 `value`。 |

### CountTo Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onEnd` | `() => void` | 动画滚动到达目标数值后触发。 |

### CountTo Methods

通过 `ref` 获取 `CountToInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `start` | `() => void` | 开始或继续播放计数动画。 |
| `pause` | `() => void` | 暂停当前计数动画。 |
| `reset` | `() => void` | 将数值重置回 `from`，并根据当前 `autoStart` 配置决定是否立即重新播放。 |

## Types

```ts
import {
  CountTo,
  type CountToEmits,
  type CountToExpose,
  type CountToInstance,
  type CountToProps,
  type CountToSlots,
} from '@maple-design/ui-react'
```

```ts
export type CountToInstance = CountToExpose
export type CountToEmits = {end: []}
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-count-to-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-count-to-text-font-size` | `var(--mp-font-size-lg)` | `font-size` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-count-to-text-color: var(--mp-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
