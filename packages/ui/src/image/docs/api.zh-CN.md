## Image API

从 `@maple-design/ui-react/image` 导入 `Image`、`ImagePreview`（或 `Image.Preview`）、`ImagePreviewGroup`（或 `Image.PreviewGroup`）、`previewImage`（或 `Image.preview`）及相关类型。样式入口为 `@maple-design/ui-react/image/style`。

### Image 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | - | 缩略图图片地址。 |
| `previewSrc` | `string` | - | 打开大图预览时使用的高清图片地址；未传时回退使用 `src`。 |
| `fallbackSrc` | `string` | - | 缩略图加载失败时的替代回退图片地址。 |
| `alt` | `string` | - | 图片无障碍替代文本。 |
| `width` | `string \| number` | - | 图片容器宽度。 |
| `height` | `string \| number` | - | 图片容器高度。 |
| `objectFit` | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"fill"` | 图片填充裁剪方式。 |
| `objectPosition` | `string` | `"50% 50%"` | 图片在图片盒内的对齐位置（同 CSS `object-position`）。 |
| `radius` | `string \| number` | `0` | 图片圆角半径。 |
| `lazy` | `boolean` | `false` | 是否开启图片懒加载。 |
| `title` | `string` | - | 底部信息栏标题文本。 |
| `description` | `string` | - | 底部信息栏说明文字。 |
| `loadDescription` | `string` | - | 图片加载过程中展示的说明文案。 |
| `hideFooter` | `boolean \| "never"` | `false` | 是否隐藏底部说明信息栏。 |
| `footerPosition` | `"inner" \| "outer"` | `"inner"` | 底部说明区位于图片内部（`"inner"`）或外部下方（`"outer"`）。 |
| `footerClass` | `string` | - | 底部说明区自定义类名。 |
| `showLoader` | `boolean` | `false` | 加载过程中是否展示内置加载动画。 |
| `ripple` | `boolean` | `false` | 点击缩略图时是否显示水波纹反馈。 |
| `block` | `boolean` | `true` | 是否以块级容器展示。 |
| `imgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | 透传给缩略图原生 `<img>` 元素的属性。 |
| `previewDisabled` | `boolean` | `false` | 是否禁用点击缩略图打开大图预览。 |
| `open` | `boolean` | - | 受控控制内嵌单图预览的显隐状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控内嵌单图预览的初始显隐状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | 预览弹层的挂载目标容器。 |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | 透传给预览大图原生 `<img>` 元素的属性。 |
| `previewProps` | `Partial<ImagePreviewProps>` | - | 透传给内部 `ImagePreview` 的额外查看器配置项。 |

### Image 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `placeholder` | `ReactNode` | 图片加载完成前的占位内容。 |
| `loader` | `ReactNode` | 自定义加载状态指示器节点。 |
| `error` | `ReactNode` | 图片加载失败时的自定义错误态内容。 |
| `errorIcon` | `ReactNode` | 图片加载失败时的自定义图标节点。 |
| `extra` | `ReactNode` | 缩略图底部信息栏右侧附加内容。 |
| `previewActions` | `ReactNode` | 单图预览工具栏的自定义操作项内容。 |

### Image 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 单图预览请求打开或关闭时触发。 |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载成功时触发。 |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载失败时触发。 |

### Image 实例方法

通过 `ref` 获取 `ImageInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showPreview` | `() => void` | 程序化请求打开当前图片的大图预览。 |

### ImagePreview 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | - | 预览图片地址。 |
| `open` | `boolean` | - | 受控控制预览层显隐。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始显隐状态。 |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | 预览弹层挂载目标容器。 |
| `interaction` | `"auto" \| "touch" \| "desktop"` | `"auto"` | 手势与桌面交互模式选择。 |
| `showToolbar` | `boolean` | `true` | 是否显示底部缩放/旋转操作工具栏。 |
| `actionsLayout` | `ImagePreviewActionName[]` | - | 自定义工具栏内置按钮的排列与筛选项。 |
| `defaultScale` | `number` | `1` | 初始缩放倍率。 |
| `minScale` | `number` | `0.5` | 允许缩小的最小倍率。 |
| `maxScale` | `number` | `8` | 允许放大的最大倍率。 |
| `scaleStep` | `number` | `0.5` | 每次点击放大/缩小的步进增量。 |
| `wheelZoom` | `boolean` | - | 是否启用鼠标滚轮缩放。 |
| `keyboard` | `boolean` | - | 是否启用键盘快捷键操作。 |
| `draggable` | `boolean` | `true` | 是否允许拖拽平移放大后的图片。 |
| `keepDragOffset` | `boolean` | `false` | 缩放或交互后是否保留当前拖拽偏移。 |
| `imagePreventDefault` | `boolean` | `false` | 是否阻止预览图像上的浏览器默认拖拽行为。 |
| `closable` | `boolean` | `true` | 是否显示关闭按钮。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩背景是否关闭预览。 |
| `escToClose` | `boolean` | `true` | 按 `Escape` 键是否关闭预览。 |
| `lockScroll` | `boolean` | `true` | 打开期间是否锁定背景滚动。 |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | 透传给预览图原生 `<img>` 的属性。 |

### ImagePreview 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | 自定义预览主图渲染函数，接收当前缩放、旋转、位移及 `src`。 |
| `actions` | `ReactNode` | 自定义工具栏操作内容。 |
| `closeIcon` | `ReactNode` | 自定义右上角关闭按钮图标。 |
| `overlay` | `ReactNode` | 自定义背景遮罩层内容。 |
| `extra` | `ReactNode` | 预览层自定义附加浮层内容。 |

### ImagePreview 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 预览显隐请求变化时触发。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 打开过渡结束时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡结束时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 按下 `Escape` 键时触发。 |
| `onLongPress` | `() => void` | 移动端长按预览图片时触发。 |

### ImagePreview 实例方法

通过 `ref` 获取 `ImagePreviewInstance` 实例（可见状态变更请求基于当前已提交的配置生效）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 请求打开预览弹层。 |
| `close` | `() => void` | 请求关闭预览弹层。 |
| `reset` | `() => void` | 重置缩放倍率、旋转角度与拖拽位移。 |
| `zoomIn` | `() => void` | 按 `scaleStep` 放大图片。 |
| `zoomOut` | `() => void` | 按 `scaleStep` 缩小图片。 |
| `zoomTo` | `(value: number) => void` | 缩放到指定倍率。 |
| `rotateLeft` | `() => void` | 逆时针旋转 90 度。 |
| `rotateRight` | `() => void` | 顺时针旋转 90 度。 |
| `toggleFullscreen` | `() => Promise<void> \| undefined` | 切换全屏预览模式。 |

### ImagePreviewGroup 属性

`ImagePreviewGroup` 继承 `ImagePreview` 的缩放、工具栏与弹层交互属性，图片序号从 `1` 开始编号。当 `images` 图源列表更新导致受控 `value` 越界时，预览会自动就近展示最接近的可用图片，并请求将序号更新至该位置。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `images` | `readonly string[]` | - | 显式传入的多图地址列表；省略时按组内挂载的 `Image` 缩略图自动收集注册。 |
| `value` | `number` | - | 受控当前预览图序号（从 `1` 开始）。 |
| `defaultValue` | `number` | `1` | 非受控初始预览图序号（从 `1` 开始）。 |
| `loop` | `boolean` | `false` | 首尾切图是否循环衔接。 |

### ImagePreviewGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内联动注册的 `Image` 缩略图及布局节点。 |
| `indicator` | `(info: { imageNumber: number; length: number }) => ReactNode` | 自定义页码指示器，接收当前 1 基图号与总张数。 |
| `actions` | `(info: { url: string \| undefined }) => ReactNode` | 自定义工具栏操作内容，接收当前图片 `url`。 |
| `extra` | `(info: { url: string \| undefined }) => ReactNode` | 自定义附加内容，接收当前图片 `url`。 |

### ImagePreviewGroup 事件回调

切图请求触发时先调用 `onValueChange(next)`，再调用 `onChange(next, previous)`；在受控 `value` 尚未被父组件更新的连续切图请求中，`previous` 跟踪上一次请求的序号。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(imageNumber: number) => void` | 当前预览图序号变化时触发。 |
| `onChange` | `(imageNumber: number, previousImageNumber: number) => void` | 切换图片时触发，接收新图号与上一张图号。 |
| `onOpenChange` | `(open: boolean) => void` | 预览组弹层开关请求变化时触发。 |
| `onLongPress` | `(imageNumber: number) => void` | 长按某张预览图时触发，接收当前 1 基图号。 |

### ImagePreviewGroup 实例方法

`ImagePreviewGroupInstance` 除包含 `ImagePreviewInstance` 的全部控制方法外，还支持以下多图导航方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `(imageNumber?: number) => void` | 打开预览组，并可选直接定位到指定 1 基图号。 |
| `prev` | `() => void` | 切换到上一张图片。 |
| `next` | `() => void` | 切换到下一张图片。 |
| `to` | `(imageNumber: number) => void` | 跳转到指定 1 基图号。 |

### 命令式预览调用

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `previewImage` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewHandle \| undefined` | 在浏览器中命令式打开单图或多图预览（支持传图片地址、地址数组或含 `src` / `images` 及切图回调的配置对象），返回 `ImagePreviewGroupInstance` 句柄以编程控制当前预览。 |
| `Image.preview` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewHandle \| undefined` | 同 `previewImage(options)`。 |
