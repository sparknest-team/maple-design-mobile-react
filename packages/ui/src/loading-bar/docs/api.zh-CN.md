## API

通过 `@maple-design/ui-react/loading-bar` 导入 `LoadingBar` 及类型，并加载 `@maple-design/ui-react/loading-bar/style` 使用组件样式。

再次调用 `start()` 重新启动时会取消上一轮尚未执行的定时器；在完成等待或淡出阶段重复调用 `finish()` 会保持原定的关闭时间表不变。进度条在从 DOM 移除前会完整等待宽度与透明度的实际计算过渡时长及过渡延迟结束。

### Imperative Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `LoadingBar.start` | `() => void` | 在应用视口顶部挂载并启动进度条；再次调用会取消旧轮次并开启新一轮进度。 |
| `LoadingBar.finish` | `() => void` | 将当前进度推进至完成状态并在过渡结束后淡出移除。 |
| `LoadingBar.error` | `() => void` | 以错误状态颜色填满进度条并自动淡出收尾。 |
| `LoadingBar.setDefaultOptions` | `(options: LoadingBarOptions) => void` | 配置服务全局默认选项（见下方 `LoadingBarOptions`）。 |
| `LoadingBar.resetDefaultOptions` | `() => void` | 还原服务的全局默认选项。 |

## Types

```ts
import {
  LoadingBar,
  type LoadingBarInstance,
  type LoadingBarOptions,
  type LoadingBarProps,
} from '@maple-design/ui-react'
```

### LoadingBarOptions

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `color` | 正常加载状态下的进度条颜色。 | `string` | - |
| `errorColor` | 错误状态下的进度条颜色。 | `string` | - |
| `height` | 进度条高度（数字按像素处理）。 | `number \| string` | - |
| `top` | 进度条距离视口顶部的偏移量（数字按像素处理）。 | `number \| string` | - |
| `finishDelay` | 完成或报错满格后开始淡出前等待的毫秒数。 | `number` | - |

| 类型 | 说明 |
| --- | --- |
| `LoadingBarOptions` | `LoadingBar.setDefaultOptions` 接收的服务配置类型。 |
| `LoadingBarInstance` | `LoadingBar` 命令式服务方法对象类型。 |

## CSS Variables

普通／失败进度条使用可读 content-brand／content-danger，而非 action／status 填充色：细线需要在普通表面保持可辨识。color／errorColor 选项优先于默认变量。自定义背景与颜色需要重新检查对比度，高度保留 3px。

动效变量控制 width／opacity／background-color，reduce 下关闭过渡。完成隐藏等待 max(300ms, 计算后的 width 时长+delay)，隐藏后等待 max(250ms, opacity 时长+delay) 再卸载；较长覆写不会被固定 250ms 截断，显式零仍保留清理下限。200ms 显示／进度 tick 是调度策略，不是 CSS Token。时序在对应阶段刷新 DOM 后采样，不保证等待途中任意 CSS 改动或自定义 animation。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-loading-bar-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-loading-bar-error-color` | `var(--mp-sys-color-content-danger)` | `background-color` |
| `--mp-loading-bar-height` | `3px` | `height` |
| `--mp-loading-bar-transition-duration` | `250ms` | `transition` |
| `--mp-loading-bar-transition-timing-function` | `ease` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-loading-bar-color: var(--mp-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
