## API

从 `@maple-design/ui-react/drag` 导入命名组件 `Drag` 及相关类型。按需加载样式时导入 `@maple-design/ui-react/drag/style`。

切换 `popupContainer` 挂载容器时会结束当前正在进行的手势并保留已挂载的子节点状态；当节点迁移到另一个文档窗口后，尺寸监听自动跟随新窗口，且已拖动位置会重新约束在新边界范围内。组件被 React `Activity` 隐藏期间，保存的实例方法暂停响应，重新显示后可继续正常调用。可通过原生 `style` 设置初始定位、通过 `dir` 指定阅读方向。

### Drag Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `axis` | 允许触摸拖动的物理轴向（在 RTL 阅读方向下物理轴向保持不变）。 | `"x" \| "y" \| "xy"` | `"xy"` |
| `attraction` | 松手时（含轻触松手）将已拖动过的控件沿 `x`、`y` 或双轴吸附到最近边界；首次拖动前及调用 `reset()` 后保持在调用方定义的初始位置，省略时不吸附。 | `"x" \| "y" \| "xy"` | - |
| `boundary` | 物理上、下、左、右活动边界内缩量，支持像素数值及 `px`、`rem`、`vw`、`vh`、`vmin`、`vmax` 长度。 | `DragBoundary` | `{ top: 0, bottom: 0, left: 0, right: 0 }` |
| `disabled` | 禁用触摸拖拽并保留普通点击响应。 | `boolean` | `false` |
| `zIndex` | 拖拽容器堆叠层级。 | `number \| string` | `90` |
| `popupContainer` | 挂载目标容器；设为 `false` 时在原位相对最近的定位祖先元素移动。 | `string \| HTMLElement \| false` | `"body"` |

### Drag Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 可拖拽容器包裹的子内容。 |

### Drag Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 普通点击时触发；从控件上开始的拖拽手势在松手后会自动抑制该次手势派生的点击事件。 |

### Drag Methods

通过 `ref` 获取 `DragInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `reset` | `() => void` | 清除拖动位移偏移并恢复调用方定义的初始位置，子内容保持挂载。 |
| `resize` | `() => void` | 重新测量当前宿主容器尺寸，并将已拖动位置约束在最新边界范围内。 |

## Types

```ts
import {
  Drag,
  type DragAttraction,
  type DragAxis,
  type DragBoundary,
  type DragInstance,
  type DragProps,
} from '@maple-design/ui-react'
```

| 类型 | 说明 |
| --- | --- |
| `DragProps` | `Drag` 组件公开属性类型。 |
| `DragInstance` | `ref` 实例控制句柄类型。 |
| `DragAxis` | 拖拽轴向类型（`"x" \| "y" \| "xy"`）。 |
| `DragAttraction` | 边界磁吸方向类型（`"x" \| "y" \| "xy"`）。 |
| `DragBoundary` | 上下左右物理边界配置对象类型。 |

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
