## API

从 `@maple-design/ui-react/image` 导入 `Image`、`ImagePreview`（或 `Image.Preview`）、`ImagePreviewGroup`（或 `Image.PreviewGroup`）、`previewImage`（或 `Image.preview`）及相关类型。样式入口为 `@maple-design/ui-react/image/style`。

### Image Props

针对私有对象存储（OSS / S3 / MinIO 临时签名 URL）与移动端下载管控场景，`Image`、`ImagePreview`、`ImagePreviewGroup` 与 `previewImage` 遵循统一的动态地址解析与异步守卫分离准则：

- **纯净地址字段与 `resolveUrl` 按需换签**：`src` 与 `previewSrc` 保持纯字符串。已提供初始短期签名 `src` 时首屏直出（零额外请求），组件在存活及预览弹窗反复开关期间自动复用已解析地址（命中浏览器图片缓存），仅在图片加载失败（如签名 403 过期）时调用 `resolveUrl({ src, action })` 自动单次刷新重试；未传初始 `src`（业务模型仅保存 `fileKey`）时在挂载阶段（开启 `lazy` 时待 `IntersectionObserver` 进入视口后）按需解析 `action: "thumbnail"`，并在打开大图预览或触发下载时分别以 `"preview"`、`"download"` 实时换签。
- **`beforeDownload` 前置异步守卫与 `onDownload` 纯事后通知分离**：点击工具栏内置下载按钮时，等待 `resolveUrl` 与 `beforeDownload` 返回的 `Promise` 期间自动禁用锁定下载按钮防止重复点击；`beforeDownload` 返回 `false` 或 Promise reject 表示否决或已由业务通过 `fetch + Blob` / App `JSBridge` 自定义接管保存，组件终止内置 `<a>` 下载且不触发 `onDownload`（避免埋点误报）；返回 `true` 或 `undefined` 时继续执行内置下载并触发纯通知回调 `onDownload` 供状态同步与无损数据埋点。注意：由于浏览器安全策略对未返回 `Content-Disposition: attachment` 响应头的跨域图片地址会忽略 `<a download>` 属性（内置下载会自动附加 `target="_blank"` 避免覆盖当前页面），跨域 OSS / 流式下载场景建议在 `beforeDownload` 中使用 `fetch` 拉取 `Blob` 触发本地保存并返回 `false`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `src` | 缩略图图片地址。未传但提供了 `resolveUrl` 时按需动态解析。 | `string` | - |
| `previewSrc` | 打开大图预览时使用的高清图片地址；未传时依次回退使用已解析缩略图地址或 `src`。 | `string` | - |
| `fallbackSrc` | 缩略图加载（及 `resolveUrl` 单次刷新重试）失败时的替代回退图片地址。 | `string` | - |
| `resolveUrl` | 按需获取或 403 过期单次刷新图片地址，通过 `context.action` 区分 `"thumbnail"`、`"preview"` 与 `"download"` 场景，并自动桥接至内嵌单图预览或所属 `ImagePreviewGroup`。 | `(context: { src?: string; action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | 预览工具栏触发内置下载前的异步守卫；等待期间自动锁定下载按钮，返回 `false` 或 reject 时中止内置下载（可在此处接管 Blob / JSBridge 下载）且不触发 `onDownload`。 | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `alt` | 图片无障碍替代文本。 | `string` | - |
| `width` | 图片容器宽度。 | `string \| number` | - |
| `height` | 图片容器高度。 | `string \| number` | - |
| `objectFit` | 图片填充裁剪方式。 | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"fill"` |
| `objectPosition` | 图片在图片盒内的对齐位置（同 CSS `object-position`）。 | `string` | `"50% 50%"` |
| `radius` | 图片圆角半径。 | `string \| number` | `0` |
| `lazy` | 是否开启图片懒加载。 | `boolean` | `false` |
| `title` | 底部信息栏标题文本。 | `string` | - |
| `description` | 底部信息栏说明文字。 | `string` | - |
| `loadDescription` | 图片加载过程中展示的说明文案。 | `string` | - |
| `hideFooter` | 是否隐藏底部说明信息栏。 | `boolean \| "never"` | `false` |
| `footerPosition` | 底部说明区位于图片内部（`"inner"`）或外部下方（`"outer"`）。 | `"inner" \| "outer"` | `"inner"` |
| `footerClass` | 底部说明区自定义类名。 | `string` | - |
| `showLoader` | 加载过程中是否展示内置加载动画。 | `boolean` | `false` |
| `ripple` | 点击缩略图时是否显示水波纹反馈。 | `boolean` | `false` |
| `block` | 是否以块级容器展示。 | `boolean` | `true` |
| `imgProps` | 透传给缩略图原生 `<img>` 元素的属性。 | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `previewDisabled` | 是否禁用点击缩略图打开大图预览。 | `boolean` | `false` |
| `open` | 受控控制内嵌单图预览的显隐状态。 | `boolean` | - |
| `defaultOpen` | 非受控内嵌单图预览的初始显隐状态。 | `boolean` | `false` |
| `popupContainer` | 预览弹层的挂载目标容器。 | `string \| HTMLElement \| false` | `"body"` |
| `previewedImgProps` | 透传给预览大图原生 `<img>` 元素的属性。 | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `previewProps` | 透传给内部 `ImagePreview` 的额外查看器配置项。 | `Partial<ImagePreviewProps>` | - |

### Image Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `placeholder` | `ReactNode` | 图片加载完成前的占位内容。 |
| `loader` | `ReactNode` | 自定义加载状态指示器节点。 |
| `error` | `ReactNode` | 图片加载失败时的自定义错误态内容。 |
| `errorIcon` | `ReactNode` | 图片加载失败时的自定义图标节点。 |
| `extra` | `ReactNode` | 缩略图底部信息栏右侧附加内容。 |
| `previewActions` | `ReactNode` | 单图预览工具栏的自定义操作项内容。 |

### Image Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 单图预览请求打开或关闭时触发。 |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载成功时触发。 |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载失败（含 `resolveUrl` 刷新重试仍失败）时触发。 |
| `onDownload` | `(context: { url: string \| undefined }) => void` | 内置下载动作完成触发后的纯通知回调，携带最终下载的 `{ url }`，专供业务状态同步与无损埋点（若 `beforeDownload` 返回 `false` 或失败则不触发）。 |

### Image Methods

通过 `ref` 获取 `ImageInstance` 实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showPreview` | `() => void` | 程序化请求打开当前图片的大图预览。 |

### ImagePreview Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `src` | 预览图片地址；未传但提供了 `resolveUrl` 时在打开预览时动态解析。 | `string` | - |
| `resolveUrl` | 打开预览（`action: "preview"`，同一图源反复开关自动复用已解析地址）、预览图 403 过期单次重试或点击下载（`action: "download"`）时按需解析/刷新地址。 | `(context: { src?: string; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | 点击工具栏下载按钮前的异步守卫；Promise 等待期间自动禁用下载按钮防重，返回 `false` 或 reject 时终止内置下载且不触发 `onDownload`。 | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `open` | 受控控制预览层显隐。 | `boolean` | - |
| `defaultOpen` | 非受控初始显隐状态。 | `boolean` | `false` |
| `popupContainer` | 预览弹层挂载目标容器。 | `string \| HTMLElement \| false` | `"body"` |
| `interaction` | 手势与桌面交互模式选择。 | `"auto" \| "touch" \| "desktop"` | `"auto"` |
| `showToolbar` | 是否显示底部缩放/旋转操作工具栏。 | `boolean` | `true` |
| `actionsLayout` | 自定义工具栏内置按钮的排列与筛选项。 | `ImagePreviewActionName[]` | - |
| `defaultScale` | 初始缩放倍率。 | `number` | `1` |
| `minScale` | 允许缩小的最小倍率。 | `number` | `0.5` |
| `maxScale` | 允许放大的最大倍率。 | `number` | `8` |
| `scaleStep` | 每次点击放大/缩小的步进增量。 | `number` | `0.5` |
| `wheelZoom` | 是否启用鼠标滚轮缩放。 | `boolean` | - |
| `keyboard` | 是否启用键盘快捷键操作。 | `boolean` | - |
| `draggable` | 是否允许拖拽平移放大后的图片。 | `boolean` | `true` |
| `keepDragOffset` | 缩放或交互后是否保留当前拖拽偏移。 | `boolean` | `false` |
| `imagePreventDefault` | 是否阻止预览图像上的浏览器默认拖拽行为。 | `boolean` | `false` |
| `closable` | 是否显示关闭按钮。 | `boolean` | `true` |
| `overlayClosable` | 点击遮罩背景是否关闭预览。 | `boolean` | `true` |
| `escToClose` | 按 `Escape` 键是否关闭预览。 | `boolean` | `true` |
| `lockScroll` | 打开期间是否锁定背景滚动。 | `boolean` | `true` |
| `previewedImgProps` | 透传给预览图原生 `<img>` 的属性。 | `ImgHTMLAttributes<HTMLImageElement>` | - |

### ImagePreview Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | 自定义预览主图渲染函数，接收当前缩放、旋转、位移及 `src`。 |
| `actions` | `ReactNode` | 自定义工具栏操作内容。 |
| `closeIcon` | `ReactNode` | 自定义右上角关闭按钮图标。 |
| `overlay` | `ReactNode` | 自定义背景遮罩层内容。 |
| `extra` | `ReactNode` | 预览层自定义附加浮层内容。 |

### ImagePreview Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 预览显隐请求变化时触发。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 打开过渡结束时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡结束时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 按下 `Escape` 键时触发。 |
| `onLongPress` | `() => void` | 移动端长按预览图片时触发。 |
| `onDownload` | `(context: { url: string \| undefined }) => void` | 工具栏内置下载触发后的纯通知事件，携带实际下载的 `{ url }` 供无损埋点。 |

### ImagePreview Methods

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

### ImagePreviewGroup Props

`ImagePreviewGroup` 继承 `ImagePreview` 的缩放、工具栏与弹层交互属性，图片索引从 `0` 开始计数。当 `images` 图源列表更新导致受控 `value` 越界时，预览会自动就近展示最接近的可用图片，并请求将索引更新至该位置。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `images` | 显式传入的多图地址列表；省略时按组内挂载的 `Image` 缩略图自动收集注册（并优先复用子 `Image` 注册的 `resolveUrl` / `beforeDownload` / `onDownload`，未提供时回退使用组级配置）。 | `readonly string[]` | - |
| `value` | 受控当前预览图索引（从 `0` 开始）。 | `number` | - |
| `defaultValue` | 非受控初始预览图索引（从 `0` 开始）。 | `number` | `0` |
| `loop` | 首尾切图是否循环衔接。 | `boolean` | `false` |
| `resolveUrl` | 按当前 0 基索引 `index` 与 `action`（`"preview"` / `"download"`）动态换签或 403 加载报错单次刷新预览图/下载链接（同一图源组反复开关自动复用已解析预览地址）。 | `(context: { src?: string; index: number; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | 组级下载前置异步守卫，接收 `{ url, index }`；等待期间自动防重锁定，返回 `false` 或 reject 时终止内置下载且不触发 `onDownload`。 | `(context: { url: string \| undefined; index: number }) => boolean \| void \| Promise<boolean \| void>` | - |

### ImagePreviewGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内联动注册的 `Image` 缩略图及布局节点。 |
| `indicator` | `(info: { index: number; length: number }) => ReactNode` | 自定义页码指示器，接收当前 0 基索引 `index` 与总张数 `length`。 |
| `actions` | `(info: { url: string \| undefined; index: number }) => ReactNode` | 自定义工具栏操作内容，接收当前已解析图片 `url` 与 0 基索引 `index`。 |
| `extra` | `(info: { url: string \| undefined; index: number }) => ReactNode` | 自定义附加内容，接收当前已解析图片 `url` 与 0 基索引 `index`。 |

### ImagePreviewGroup Events

切图请求触发时先调用 `onChange(next)`，再调用 `onChange(next, previous)`；在受控 `value` 尚未被父组件更新的连续切图请求中，`previous` 跟踪上一次请求的索引。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(index: number, previousIndex: number) => void` | 切换图片时触发，接收新索引与上一张索引。 |
| `onOpenChange` | `(open: boolean) => void` | 预览组弹层开关请求变化时触发。 |
| `onLongPress` | `(index: number) => void` | 长按某张预览图时触发，接收当前 0 基索引。 |
| `onDownload` | `(context: { url: string \| undefined; index: number }) => void` | 工具栏内置下载触发后的纯通知事件，携带 `{ url, index }` 供业务埋点。 |

### ImagePreviewGroup Methods

`ImagePreviewGroupInstance` 除包含 `ImagePreviewInstance` 的全部控制方法外，还支持以下多图导航方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `(index?: number) => void` | 打开预览组，并可选直接定位到指定 0 基索引。 |
| `prev` | `() => void` | 切换到上一张图片。 |
| `next` | `() => void` | 切换到下一张图片。 |
| `to` | `(index: number) => void` | 跳转到指定 0 基索引。 |

### Image Service

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `previewImage` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewExpose \| undefined` | 在浏览器中命令式打开单图或多图预览（支持传图片地址、地址数组或含 `src` / `images`、`resolveUrl`、`beforeDownload`、`onDownload` 及切图回调的配置对象；单图模式下自动将 `index` 适配为 `0`），返回 `ImagePreviewGroupInstance` 句柄以编程控制当前预览。 |
| `Image.preview` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewExpose \| undefined` | 同 `previewImage(options)`。 |

## Types

```ts
import {
  ImagePreview,
  imagePreview,
  ImagePreviewFn,
  previewImage,
  ImagePreviewGroup,
  ImagePreviewAction,
  Image,
  type ImageInstance,
  type ImagePreviewActionInstance,
  type ImagePreviewActionName,
  type ImagePreviewActionProps,
  type ImagePreviewActionSlots,
  type ImagePreviewExpose,
  type ImagePreviewGroupInstance,
  type ImagePreviewGroupProps,
  type ImagePreviewGroupSlots,
  type ImagePreviewImageSlotProps,
  type ImagePreviewInstance,
  type ImagePreviewOptions,
  type ImagePreviewProps,
  type ImagePreviewSlots,
  type ImagePreviewUserOptions,
  type ImageProps,
  type ImageSlots,
} from '@maple-design/ui-react'
```

```ts
export type ImagePreviewActionName = | "prev" | "next" | "fullScreen" | "rotateLeft" | "rotateRight" | "originalSize" | "zoomOut" | "zoomIn" | "download" | "close"
export type ImagePreviewActionInstance = HTMLButtonElement
export type ImagePreviewUserOptions = ImagePreviewOptions | string | readonly string[]
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/zh-CN/components/theme-provider/) 进行样式定制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-image-preview-arrow-background-color` | `rgba(38, 38, 38, 0.92)` | `background-color` |
| `--mp-image-preview-arrow-background-color-hover` | `rgba(56, 56, 56, 0.96)` | `background-color` |
| `--mp-image-preview-arrow-color` | `#fff` | `color` |
| `--mp-image-preview-close-icon-right` | `14px` | `inset-inline-end` |
| `--mp-image-preview-close-icon-top` | `14px` | `top` |
| `--mp-image-preview-swipe-indicators-padding` | `16px 0` | `padding` |
| `--mp-image-preview-swipe-indicators-text-color` | `#ddd` | `color` |
| `--mp-image-preview-zoom-container-background-color` | `#000` | `background`, `background-color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-image-preview-arrow-background-color: rgba(38, 38, 38, 0.92);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
