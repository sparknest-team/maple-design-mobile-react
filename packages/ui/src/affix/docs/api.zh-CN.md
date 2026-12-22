## API

从 `@maple-design/ui-react/affix` 导入 `Affix`、`AffixProps` 和 `AffixInstance`，从 `@maple-design/ui-react/affix/style` 导入样式。

### Affix Props

同时设置 `offsetTop` 与 `offsetBottom` 时，`offsetBottom` 优先。JavaScript 定位模式支持数字、`px`、`rem` 和视口单位；`cssMode` 开启后使用原生 CSS `sticky`，遵循浏览器的滚动祖先规则。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `offsetTop` | 距离滚动容器顶部的触发与固定偏移距离。 | `number \| string` | `0` |
| `offsetBottom` | 距离滚动容器底部的触发与固定偏移距离，传入时优先于 `offsetTop`。 | `number \| string` | - |
| `target` | 测量偏移基准的滚动目标，接受选择器、DOM 元素或 `Window`。 | `string \| HTMLElement \| Window` | `window` |
| `targetContainer` | 可选的额外滚动监听容器，接受选择器、DOM 元素或 `Window`。 | `string \| HTMLElement \| Window` | - |
| `zIndex` | 固定状态下的层级 `z-index`。 | `number \| string` | `10` |
| `disabled` | 是否禁用固钉固定行为。 | `boolean` | `false` |
| `cssMode` | 是否改用 CSS `position: sticky` 实现固定。 | `boolean` | `false` |

### Affix Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 需要固定的子内容。 |

### Affix Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(fixed: boolean, offset: number) => void` | 固定状态变化时触发，接收最新固定状态与当前测量的偏移值。 |

### Affix Methods

通过 `ref` 获取 `AffixInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `updatePosition` | `() => Promise<void>` | 外部布局变化后手动重新绑定滚动目标并在下一帧测量更新位置，可 `await` 等待测量完成。 |

## Types

```ts
import {
  Affix,
  type AffixInstance,
  type AffixProps,
  type AffixTarget,
} from '@maple-design/ui-react'
```

```ts
export type AffixTarget = string | HTMLElement | Window
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
