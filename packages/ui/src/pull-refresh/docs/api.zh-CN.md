## API

从 `@maple-design/ui-react/pull-refresh` 导入 `PullRefresh` 及公开类型 `PullRefreshProps`、`PullRefreshStatus`、`PullRefreshInstance`。按需加载样式时导入 `@maple-design/ui-react/pull-refresh/style`。

### PullRefresh Props

下拉手势仅跟踪起始触点，其他触点的结束或取消事件不影响当前手势；检测到多指移动时会取消下拉并释放滚动锁。React `Activity` 隐藏会取消尚未发送的刷新通知并释放手势持有的滚动锁，恢复显示后可通过新手势请求刷新；受控应用通过更新 `value` 标记异步刷新完成。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控加载刷新状态；设为 `false` 结束刷新。 | `boolean` | `undefined` |
| `defaultValue` | 非受控初始加载状态。 | `boolean` | `false` |
| `disabled` | 是否禁用下拉刷新手势。 | `boolean` | `false` |
| `target` | 指定监听滚动位置的容器选择器或元素；省略时查找最近的可滚动祖先，未找到则回退至所属 `Window`。 | `string \| HTMLElement` | - |
| `animationDuration` | 顶部指示器回弹过渡动画时长（毫秒）。 | `number \| string` | `300` |
| `successDuration` | 刷新完成后成功状态指示器停留时长（毫秒）。 | `number \| string` | `2000` |
| `bgColor` | 普通下拉与加载状态下指示器的背景颜色。 | `string` | - |
| `color` | 普通下拉与加载状态下指示器的前景图标颜色。 | `string` | - |
| `successBgColor` | 刷新成功状态下指示器的背景颜色。 | `string` | - |
| `successColor` | 刷新成功状态下指示器的前景图标颜色。 | `string` | - |

### PullRefresh Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 包裹在下拉刷新容器内的页面或列表内容。 |

### PullRefresh Events

有效下拉释放后，依次调用 `onValueChange(true)`、`onChange(true)`，最后触发 `onRefresh()`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(loading: boolean) => void` | 有效下拉触发加载或结束加载时首先调用。 |
| `onChange` | `(loading: boolean) => void` | 加载状态变化通知，在 `onValueChange` 之后、`onRefresh` 之前调用。 |
| `onRefresh` | `() => void` | 报告一次有效的下拉刷新请求；受控模式下应将 `value` 设为 `true` 接受刷新，任务完成后再设为 `false`。 |

### PullRefresh Methods

通过 `ref`（类型 `PullRefreshInstance`）获取根容器 `HTMLDivElement`。

## Types

```ts
import {
  PullRefresh,
  type PullRefreshInstance,
  type PullRefreshProps,
  type PullRefreshStatus,
} from '@maple-design/ui-react'
```

```ts
export type PullRefreshStatus = "default" | "pulling" | "loosing" | "loading" | "success"
export type PullRefreshInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-pull-refresh-background-color` | `#fff` | `background-color` |
| `--mp-pull-refresh-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-pull-refresh-icon-size` | `25px` | `font-size` |
| `--mp-pull-refresh-size` | `40px` | `height`, `width` |
| `--mp-pull-refresh-success-color` | `var(--mp-sys-color-content-success)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-pull-refresh-background-color: #fff;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
