## API

从 `@maple-design/ui-react/index-bar` 导入 `IndexBar` 与 `IndexAnchor`（或使用 `IndexBar.Anchor`）。按需加载样式时导入 `@maple-design/ui-react/index-bar/style`。

被 React `Activity` 隐藏后重新显示的缓存 `IndexBar` 会在内部锚点注册完成后自动恢复到之前的活动索引位置，且恢复过程不会额外增加 `onClick` 或 `onChange` 的触发次数；若在重新显示期间发出了显式的 `scrollTo` 命令，则以该显式命令为准。

### IndexBar Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `sticky` | 是否启用分组锚点标题滚动吸顶。 | `boolean` | `true` |
| `stickyCssMode` | 吸顶是否使用原生 CSS `sticky` 模式。 | `boolean` | `false` |
| `stickyOffsetTop` | 锚点吸顶及点击跳转对齐时的顶部偏移距离（支持像素数值或 CSS 长度）。 | `number \| string` | `0` |
| `hideList` | 是否隐藏侧边索引导航按钮栏（隐藏后各分组锚点及实例 `scrollTo` 方法仍可正常使用）。 | `boolean` | `false` |
| `zIndex` | 吸顶标题与索引栏的基础堆叠层级。 | `number \| string` | `1` |
| `highlightColor` | 当前激活索引项的高亮文字颜色。 | `string` | - |
| `duration` | 点击索引或调用 `scrollTo` 跳转时的平滑滚动动画时长（单位 ms，支持数字或数字字符串）。 | `number \| string` | `0` |

### IndexBar Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderAnchorName` | `(index: string \| number) => ReactNode` | 自定义侧边索引按钮的显示内容（请保留有意义的可访问文本名称）。 |
| `children` | `ReactNode` | 包含若干 `IndexBar.Anchor` 及分组列表项的主体内容。 |

### IndexBar Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(index: string \| number) => void` | 用户手动点击或激活侧边索引按钮时首先触发。 |
| `onChange` | `(index: string \| number) => void` | 手动激活跳转或容器滚动产生新的当前活动索引时触发。 |

### IndexBar Methods

通过 `ref` 获取 `IndexBarInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollTo` | `(index: string \| number, options?: { event?: boolean }) => void` | 在所属滚动容器中滚动定位到指定 `index` 锚点；传入 `{ event: false }` 可抑制本次命令触发 `onChange` 通知。 |

### IndexAnchor Props

`IndexAnchor` 与 `IndexBar.Anchor` 指向同一个分组锚点组件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `index` | 当前分组锚点的唯一索引标识。 | `string \| number` | - |

### IndexAnchor Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义分组锚点标题内容；省略时默认展示 `index` 文本。 |

### IndexAnchor Methods

`ref`（类型 `IndexAnchorInstance`）指向该锚点标题原生 `HTMLDivElement`。

## Types

```ts
import {
  IndexAnchor,
  IndexBar,
  type IndexAnchorInstance,
  type IndexAnchorProps,
  type IndexBarInstance,
  type IndexBarProps,
  type IndexBarScrollToOptions,
} from '@maple-design/ui-react'
```

| 类型 | 说明 |
| --- | --- |
| `IndexBarProps` | `IndexBar` 公开属性类型。 |
| `IndexAnchorProps` | `IndexAnchor` 公开属性类型。 |
| `IndexBarScrollToOptions` | `scrollTo` 方法选项类型（`{ event?: boolean }`）。 |
| `IndexBarInstance` | `IndexBar` 实例句柄类型。 |
| `IndexAnchorInstance` | `IndexAnchor` 根 `HTMLDivElement` 引用类型。 |

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-index-bar-list-bottom` | `auto` | `bottom` |
| `--mp-index-bar-list-item-active-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-index-bar-list-item-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-index-bar-list-item-font-size` | `var(--mp-font-size-xs)` | `font-size` |
| `--mp-index-bar-list-item-height` | `14px` | `height` |
| `--mp-index-bar-list-item-padding` | `0 10px` | `padding` |
| `--mp-index-bar-list-left` | `auto` | `inset-inline-start` |
| `--mp-index-bar-list-right` | `0` | `inset-inline-end` |
| `--mp-index-bar-list-top` | `50%` | `top` |
| `--mp-index-bar-list-transform` | `translate(0, -50%)` | `transform` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-index-bar-list-item-active-color: var(--mp-sys-color-content-danger);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
