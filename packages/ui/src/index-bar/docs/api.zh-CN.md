## API

从 `@maple-design/ui-react/index-bar` 导入 `IndexBar` 与 `IndexAnchor`（或使用 `IndexBar.Anchor`）。按需加载样式时导入 `@maple-design/ui-react/index-bar/style`。

被 React `Activity` 隐藏后重新显示的缓存 `IndexBar` 会在内部锚点注册完成后自动恢复到之前的活动索引位置，且恢复过程不会额外增加 `onClick` 或 `onChange` 的触发次数；若在重新显示期间发出了显式的 `scrollTo` 命令，则以该显式命令为准。

### IndexBar 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `sticky` | `boolean` | `true` | 是否启用分组锚点标题滚动吸顶。 |
| `stickyCssMode` | `boolean` | `false` | 吸顶是否使用原生 CSS `sticky` 模式。 |
| `stickyOffsetTop` | `number \| string` | `0` | 锚点吸顶及点击跳转对齐时的顶部偏移距离（支持像素数值或 CSS 长度）。 |
| `hideList` | `boolean` | `false` | 是否隐藏侧边索引导航按钮栏（隐藏后各分组锚点及实例 `scrollTo` 方法仍可正常使用）。 |
| `zIndex` | `number \| string` | `1` | 吸顶标题与索引栏的基础堆叠层级。 |
| `highlightColor` | `string` | - | 当前激活索引项的高亮文字颜色。 |
| `duration` | `number \| string` | `0` | 点击索引或调用 `scrollTo` 跳转时的平滑滚动动画时长（单位 ms，支持数字或数字字符串）。 |

### IndexBar 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderAnchorName` | `(index: string \| number) => ReactNode` | 自定义侧边索引按钮的显示内容（请保留有意义的可访问文本名称）。 |
| `children` | `ReactNode` | 包含若干 `IndexBar.Anchor` 及分组列表项的主体内容。 |

### IndexBar 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(index: string \| number) => void` | 用户手动点击或激活侧边索引按钮时首先触发。 |
| `onChange` | `(index: string \| number) => void` | 手动激活跳转或容器滚动产生新的当前活动索引时触发。 |

### IndexBar 实例方法

通过 `ref` 获取 `IndexBarInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollTo` | `(index: string \| number, options?: { event?: boolean }) => void` | 在所属滚动容器中滚动定位到指定 `index` 锚点；传入 `{ event: false }` 可抑制本次命令触发 `onChange` 通知。 |

### IndexAnchor 属性

`IndexAnchor` 与 `IndexBar.Anchor` 指向同一个分组锚点组件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `index` | `string \| number` | - | 当前分组锚点的唯一索引标识。 |

### IndexAnchor 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义分组锚点标题内容；省略时默认展示 `index` 文本。 |

### IndexAnchor 实例引用

`ref`（类型 `IndexAnchorInstance`）指向该锚点标题原生 `HTMLDivElement`。

### 类型定义

| 类型 | 说明 |
| --- | --- |
| `IndexBarProps` | `IndexBar` 公开属性类型。 |
| `IndexAnchorProps` | `IndexAnchor` 公开属性类型。 |
| `IndexBarScrollToOptions` | `scrollTo` 方法选项类型（`{ event?: boolean }`）。 |
| `IndexBarInstance` | `IndexBar` 实例句柄类型。 |
| `IndexAnchorInstance` | `IndexAnchor` 根 `HTMLDivElement` 引用类型。 |

### CSS 变量

| 变量 | 说明 |
| --- | --- |
| `--mp-index-bar-list-top` | 索引栏顶部定位偏移。 |
| `--mp-index-bar-list-bottom` | 索引栏底部定位偏移。 |
| `--mp-index-bar-list-left` | 索引栏左侧定位偏移（随阅读方向映射）。 |
| `--mp-index-bar-list-right` | 索引栏右侧定位偏移（随阅读方向映射）。 |
| `--mp-index-bar-list-transform` | 索引栏定位变换（`transform`）。 |
| `--mp-index-bar-list-item-color` | 索引按钮默认文字颜色。 |
| `--mp-index-bar-list-item-active-color` | 激活索引按钮文字颜色。 |
| `--mp-index-bar-list-item-font-size` | 索引按钮字号。 |
| `--mp-index-bar-list-item-height` | 索引按钮单项高度。 |
| `--mp-index-bar-list-item-padding` | 索引按钮单项内边距。 |
