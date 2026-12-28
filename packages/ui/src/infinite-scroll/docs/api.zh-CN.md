## API

从 `@maple-design/ui-react/infinite-scroll` 导入 `InfiniteScroll`、`InfiniteScrollProps` 和 `InfiniteScrollInstance`，从 `@maple-design/ui-react/infinite-scroll/style` 导入样式。

### InfiniteScroll Props

每次触发加载或重试时，组件先通过 `onStatusChange` 报告 `"loading"`；若在该回调内同步将组件设为 `disabled` 或卸载组件，当次加载会自动取消。异步请求结束后由调用方根据结果更新下一阶段 `status`（如 `"idle"`、`"error"` 或 `"finished"`）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 当前加载状态。 | `"idle" \| "loading" \| "error" \| "finished"` | `"idle"` |
| `target` | 指定监听的滚动容器元素或 CSS 选择器；组件重渲染时滚动监听器会自动跟随选择器最新匹配到的元素。 | `string \| HTMLElement` | - |
| `bottomOffset` | 距离滚动容器底部触发加载的阈值距离（单位 px）。 | `number \| string` | `0` |
| `immediate` | 挂载后是否立即检查一次初始滚动位置并在未满屏时触发加载。 | `boolean` | `true` |
| `disabled` | 是否暂停触底加载与失败重试。 | `boolean` | `false` |

### InfiniteScroll Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 列表主体内容。 |
| `loading` | `ReactNode` | `status="loading"` 时的自定义底部加载指示内容。 |
| `finished` | `ReactNode` | `status="finished"` 时的自定义底部已加载完毕提示内容。 |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | `status="error"` 时的自定义底部失败提示；传入渲染函数时接收 `retry` 重试方法。 |

### InfiniteScroll Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onStatusChange` | `(value: "idle" \| "loading" \| "error" \| "finished") => void` | 组件发起加载或重试切换至 `"loading"` 时触发。 |
| `onLoad` | `() => void` | 滚动触底（或初始未满屏）且处于 `"idle"` 状态时触发，用于请求下一页数据。 |
| `onRetry` | `() => void` | 在 `"error"` 状态下点击错误提示或调用实例 `retry()` 时触发，用于重试失败请求。 |

### InfiniteScroll Methods

通过 `ref` 获取 `InfiniteScrollInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `check` | `() => void` | 手动立即检查当前滚动位置是否满足触底加载条件。 |
| `retry` | `() => void` | 在 `"error"` 状态下程序化发起一次重试请求。 |

## Types

```ts
import {
  InfiniteScroll,
  type InfiniteScrollExpose,
  type InfiniteScrollInstance,
  type InfiniteScrollProps,
  type InfiniteScrollStatus,
} from '@maple-design/ui-react'
```

```ts
export type InfiniteScrollStatus = "idle" | "loading" | "error" | "finished"
export type InfiniteScrollInstance = InfiniteScrollExpose
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-infinite-scroll-error-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-infinite-scroll-loading-gap` | `8px` | `gap` |
| `--mp-infinite-scroll-status-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-infinite-scroll-status-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-infinite-scroll-status-min-height` | `50px` | `min-height` |
| `--mp-infinite-scroll-status-padding` | `12px 0` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-infinite-scroll-error-color: var(--mp-sys-color-content-danger);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
