## API

从 `@maple-design/ui-react/upload` 导入 `Upload`、`useUploader` 及类型 `UploadProps`、`UploadInstance`、`UploadFileItem`、`UploadRejectedFile`。样式入口为 `@maple-design/ui-react/upload/style`。

### Upload Props

每个 `UploadFileItem` 包含稳定的 `uid`、`status` 和 `percent`，并可携带 `File`、`url`、`thumbnailUrl`、`duration`、`response` 与 `error`。列表缩略图（`picture` / `picture-card`）优先展示轻量 `thumbnailUrl`（未传时回退 `url`），而点击打开内置 `ImagePreviewGroup` 大图查看器时优先展示高清原图 `url`（未传时回退 `thumbnailUrl`）；视频条目仅在提供 `thumbnailUrl`（或经 `resolveUrl` 解析出封面）时渲染缩略封面图，并始终通过独立视频弹层播放而不混入图片预览组。

接入私有对象存储（OSS / S3 / MinIO 临时签名 URL）时，`file.url` 与 `file.thumbnailUrl` 保持纯字符串（组件内部缓存解析结果，绝不篡改受控表单 JSON 数据）：

- **图片识别优先级**：`file.isImage` > 组件 `isImage` > 内置推断（`type: 'image/*'` 或图片后缀 > `.pdf` 等明确非图片 MIME/后缀 > `picture` / `picture-card` 模式下无后缀纯 ID 条目默认按图片探测，加载失败自动回退为文件占位符）。
- **按需解析与缓存**：无初始 URL 的图片项挂载时按需解析一次 `thumbnail`，并在预览弹窗反复开关期间复用已解析的 `preview` 地址（403 `onError` 过期时单次重签）；非图片附件挂载零请求，仅在点击预览或下载时按需解析。
- **预览分流**：`beforePreview` 返回 `false` 可自定义接管（等待期间展示 `aria-busy` 防重且不触发 `onPreview`）；内置预览将图片送入 `ImagePreviewGroup`、视频送入视频弹层、其他文件（如 PDF）通过 `window.open` 在新标签页打开。
- **跨域下载**：浏览器对未返回 `Content-Disposition: attachment` 的跨域地址会忽略 `<a download>`；跨域 OSS 或二进制流下载请在 `beforeDownload` 中通过 `fetch/axios -> Blob`（或 `JSBridge`）保存本地并返回 `false`（同时抑制 `onDownload` 防止埋点误报）。

已接受的文件或仍打开的预览引用本地对象地址（`object-url`）时，该地址始终保持可用。所选文件的 `onRead` 通知全部发出后才开始自动提交；上传过程中切换为 `disabled` 或 `readOnly` 时，已开始的请求仍会更新内部队列，但在锁定期间抑制 `onProgress`、`onSuccess` 和 `onError` 通知。`disabled` 时阻止激活下载操作，`readOnly` 时仍可正常预览与下载文件。受控队列在 `beforeRemove` 等待期间为同一 `uid` 换入新的 `File` 或 `url` 后，新附件可发起独立删除确认，旧确认结果不会改动当前列表；仅有 `url` 的条目更换 `url` 时会取消旧请求并忽略迟到回调；在 `onChange` 中同步重试同一文件时，旧请求尚未发出的完成通知会停止；若 `abort()` 同步替换受控队列中的文件，旧文件的取消或删除不会影响替换后的新条目。取消弹层延迟编辑后，同批到达的选文件、接收文件、移除和上传操作不会执行；父组件保持受控编辑器打开时后续仍可正常操作。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控文件队列数组。 | `UploadFileItem[] \| null` | `undefined` |
| `defaultValue` | 非受控初始文件队列数组。 | `UploadFileItem[]` | `[]` |
| `accept` | 允许接收的文件 MIME 类型或扩展名列表。 | `string` | - |
| `multiple` | 是否支持一次选择多个文件。 | `boolean` | `false` |
| `directory` | 是否开启文件夹目录选择。 | `boolean` | `false` |
| `capture` | 移动端设备媒体直接捕获模式。 | `boolean \| 'user' \| 'environment'` | - |
| `draggable` | 是否允许拖拽文件到触发区（指针在同一拖放区子元素间移动时保留 `dragOver`，不可用时清除；嵌套拖放区由指针下最近的可用区域接收）。 | `boolean` | `false` |
| `reupload` | 是否允许替换已有上传项。 | `boolean` | `false` |
| `maxFiles` | 最大允许上传的文件总数。 | `number` | - |
| `maxFileSize` | 单个文件最大字节数限制。 | `number` | - |
| `maxTotalSize` | 队列所有文件合计最大字节数限制。 | `number` | - |
| `autoUpload` | 文件读取完成后（且已提供 `request` 时）是否自动发起上传请求。 | `boolean` | `true` |
| `request` | 托管异步上传执行器，接收 `(file, { signal, onProgress })` 并返回 `Promise`；内部自动管理 `AbortController`（取消、替换、失活或卸载时触发 `signal` 中止），兑现时自动推进为 `'success'`（返回对象含非空 `url` / `thumbnailUrl` 时自动合并回条目），拒绝时自动推进为 `'error'`（已中止的请求不会误覆盖为 `'error'`）。 | `(file: UploadFileItem, context: { signal: AbortSignal; onProgress: (percent: number, event?: ProgressEvent) => void }) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } \| void>` | - |
| `resolveType` | 本地文件读取与预览 URL 解析方式。 | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` |
| `createThumbnailUrl` | 自定义生成缩略图 URL 的同步或异步函数。 | `(options: UploadThumbnailOptions) => string \| Promise<string \| undefined> \| undefined` | - |
| `resolveUrl` | 私有对象存储动态地址解析与 403 单次刷新函数，按 `context.action`（`'thumbnail'` \| `'preview'` \| `'download'`）返回对应签名地址，不会修改原始 `UploadFileItem`。 | `(file: UploadFileItem, context: { action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `listType` | 文件列表展示样式。 | `'text' \| 'picture' \| 'picture-card'` | `'text'` |
| `isImage` | 自定义判定条目是否为图片（控制缩略图渲染、自动 `thumbnail` 解析与 `ImagePreviewGroup` 分流）；优先级低于 `file.isImage`、高于内置推断。 | `boolean \| ((file: UploadFileItem) => boolean)` | - |
| `imageFit` | 缩略图填充裁剪方式。 | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `triggerPosition` | 文件选择触发器相对于列表的排列位置。 | `'before' \| 'after'` | `'after'` |
| `initialTriggerInteractive` | 初始挂载阶段触发区交互标志。 | `boolean` | `false` |
| `beforeChoose` | 唤起系统文件选择器前的异步守卫；等待期间自动展示加载反馈并防重锁定，返回 `false` 或 reject 时终止打开文件选择器。 | `(event: Event) => boolean \| void \| Promise<boolean \| void>` | - |
| `preview` | 是否开启内置图片/视频预览弹层。 | `boolean` | `true` |
| `previewProps` | 透传给内置 `ImagePreviewGroup` 图片预览查看器的配置（如 `actionsLayout`、`loop`、`interaction` 等），同时自动桥接 `Upload` 的 `resolveUrl`、`beforeDownload` 与 `onDownload`。 | `Partial<ImagePreviewGroupProps>` | - |
| `showFileList` | 是否展示已选文件列表。 | `boolean` | `true` |
| `showUploadButton` | 是否展示文件选择触发按钮。 | `boolean` | `true` |
| `showPreviewButton` | 列表项是否展示预览操作按钮。 | `boolean` | `true` |
| `showRemoveButton` | 列表项是否展示移除按钮。 | `boolean` | `true` |
| `showRetryButton` | 上传失败项是否展示重试按钮。 | `boolean` | `true` |
| `showCancelButton` | 上传进行中是否展示取消按钮。 | `boolean` | `true` |
| `showDownloadButton` | 已完成项是否展示下载按钮。 | `boolean` | `false` |
| `beforeAdd` | 批量加入队列前调整或过滤文件列表。 | `(files: File[]) => File[] \| Promise<File[]>` | - |
| `beforeRead` | 读取单个文件前校验或替换待处理 `File`。 | `(file: File) => boolean \| File \| Promise<boolean \| File>` | - |
| `beforeUpload` | 发送上传请求前拦截或替换待上传文件。 | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | - |
| `beforeRemove` | 移除文件前的确认守卫。 | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | - |
| `beforePreview` | 打开内置预览前的异步守卫，接收 `(file, { url })`；等待期间自动展示加载反馈并防重锁定，返回 `false` 或 reject 时终止内置预览与 `onPreview` 通知（适合异步鉴权或自定义文档查看器接管）。 | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `beforeDownload` | 触发文件下载前的异步守卫，接收 `(file, { url })`；等待期间自动禁用当前下载按钮防重，返回 `false` 或 reject 时终止内置下载与 `onDownload` 通知（适合 `fetch + Blob` 或 `JSBridge` 自定义下载接管）。 | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `elevation` | 卡片表面阴影层级。 | `boolean \| number` | `false` |
| `ripple` | 是否开启点击水波纹反馈。 | `boolean` | `true` |
| `disabled` | 禁用上传与下载交互。 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 只读模式（禁止增删改文件，保留预览与下载）。 | `boolean` | `undefined` |
| `editMode` | 直接编辑或移动端弹层草稿编辑模式。 | `'direct' \| 'popup'` | `'direct'` |
| `open` | 弹层编辑模式下的受控打开状态。 | `boolean` | `undefined` |
| `defaultOpen` | 弹层编辑模式下的非受控初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 延迟编辑入口触发点击区域。 | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | 预览或延迟编辑弹层的挂载容器。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑确认提交前的守卫。 | `FormBeforeFieldCommit<UploadFileItem[] \| null>` | - |
| `clearable` | 延迟编辑弹层是否允许一键清空队列。 | `boolean` | `false` |
| `emptyValue` | 清空时写入的模型值或工厂函数。 | `UploadFileItem[] \| null \| (() => UploadFileItem[] \| null)` | `undefined` |
| `emptyValues` | 自定义判为空值的列表。 | `readonly unknown[]` | - |
| `placeholder` | 延迟编辑触发器为空时的占位文本。 | `string` | - |
| `readPretty` | 是否启用纯阅读摘要展示态。 | `boolean` | `undefined` |
| `emptyText` | 纯阅读态为空时的占位文本。 | `string` | `'-'` |

### Upload Slots

默认文件选择器仅由 DOM 触发区内部的点击启动；渲染在 `Portal` 中的自定义控件请显式调用 `scope.chooseFile()`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTrigger` | `(scope: { chooseFile: () => Promise<void>; dragOver: boolean; disabled: boolean; describedBy: string \| undefined }) => ReactNode` | 自定义文件选择与拖拽触发区域。 |
| `renderItem` | `(scope: { file: UploadFileItem; index: number; remove: () => Promise<void>; retry: () => Promise<void>; abort: () => void; replace: () => Promise<void> }) => ReactNode` | 自定义单个文件列表项内容与操作。 |
| `renderRemoveButton` | `(scope: UploadItemSlotProps) => ReactNode` | 自定义文件项的移除按钮控件。 |
| `renderRead` | `(scope: { value: UploadFileItem[] \| null; text: string }) => ReactNode` | 自定义 `readPretty` 阅读态文件摘要内容。 |

### Upload Events

进度与完成回调均携带当前队列项的最新文件名、URL 等元数据。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(files: UploadFileItem[] \| null, changed?: UploadFileItem) => void` | 文件队列更新时触发，第 1 个参数为最新文件列表，第 2 个参数可选携带本次发生变化的单个条目。 |
| `onRead` | `(file: UploadFileItem) => void` | 本地文件读取与缩略图准备完成时触发。 |
| `onProgress` | `(file: UploadFileItem, event: UploadProgressEvent) => void` | 上传进度更新时触发。 |
| `onSuccess` | `(file: UploadFileItem) => void` | 单个文件上传成功时触发。 |
| `onError` | `(file: UploadFileItem) => void` | 单个文件上传失败时触发。 |
| `onRejected` | `(files: UploadRejectedFile[]) => void` | 文件因类型、大小、数量或前置守卫被拒绝时触发，携带拒绝原因。 |
| `onExceed` | `(files: File[], current: UploadFileItem[]) => void` | 所选文件超出 `maxFiles` 数量上限时触发。 |
| `onRemove` | `(file: UploadFileItem) => void` | 文件从队列移除后触发。 |
| `onReplace` | `(file: UploadFileItem, previous: UploadFileItem) => void` | 替换已有文件条目完成后触发。 |
| `onPreview` | `(file: UploadFileItem, event: UploadPreviewEvent) => void` | 预览守卫通过后触发的预览通知，`event.url` 携带已解析的真实预览地址；同步场景仍兼容 `event.preventDefault()`，异步校验或自定义接管请使用 `beforePreview`。 |
| `onDownload` | `(file: UploadFileItem, context: { url: string \| undefined }) => void` | 内置下载（含列表下载按钮与内置 `ImagePreviewGroup` 工具栏下载）执行后的纯通知事件，携带 `{ url }` 专供状态同步与无损埋点。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层显隐请求变化时触发。 |

### Upload Methods

通过 `ref` 获取 `UploadInstance`。不传参数调用 `abort()` 会取消正在上传的请求并阻止队列中尚未发出的自动上传，尚未开始上传的文件保留原状态以便后续手动 `submit()`。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `chooseFile` | `() => Promise<void>` | 打开系统文件选择器添加文件。 |
| `submit` | `(file?: UploadFileItem) => Promise<void>` | 手动提交指定文件或队列中所有待上传文件。 |
| `retry` | `(file: UploadFileItem) => Promise<void>` | 重新上传指定的失败或已取消文件。 |
| `abort` | `(file?: UploadFileItem) => void` | 取消指定文件或全部活动中的上传请求。 |
| `remove` | `(file: UploadFileItem) => Promise<void>` | 经由 `beforeRemove` 守卫请求移除指定文件。 |
| `replace` | `(file: UploadFileItem, replacement?: File) => Promise<void>` | 用传入的 `File` 或打开文件选择器替换指定队列条目。 |
| `reset` | `() => void` | 中止活动请求并清空重置内部文件队列。 |
| `clearSuccess` | `() => void` | 从队列中批量清除状态为 `'success'` 的文件。 |
| `clearError` | `() => void` | 从队列中批量清除状态为 `'error'` 的文件。 |
| `getFiles` | `(status?: UploadStatus) => UploadFileItem[]` | 获取全部或按指定 `UploadStatus` 筛选的文件条目副本列表。 |
| `preview` | `(file: UploadFileItem) => void` | 打开内置预览查看指定文件（也可传入列表外的独立图片条目）。 |
| `closePreview` | `() => void` | 关闭当前打开的内置预览弹层。 |

## Types

```ts
import {
  Upload,
  useUploader,
  type UploadEmits,
  type UploadExpose,
  type UploadFileItem,
  type UploadInstance,
  type UploadItemSlotProps,
  type UploadPreviewEvent,
  type UploadProgressEvent,
  type UploadProps,
  type UploadRejectedFile,
  type UploadRejectedReason,
  type UploadSlots,
  type UploadStatus,
  type UploadStyleProps,
  type UploadThumbnailOptions,
  type UploadTriggerSlotProps,
} from '@maple-design/ui-react'
```

### UploadFileItem

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `uid` | 文件条目稳定唯一标识（必填）。 | `string` | - |
| `status` | 当前上传生命周期状态（必填）。 | `UploadStatus` | - |
| `percent` | 上传进度百分比 `0 ~ 100`（必填）。 | `number` | - |
| `name` | 文件显示名称。 | `string` | - |
| `url` | 文件或高清原图访问地址（始终保持纯字符串）。 | `string` | - |
| `thumbnailUrl` | 列表轻量缩略图或视频封面地址（始终保持纯字符串）。 | `string` | - |
| `type` | 文件 MIME 类型（如 `'image/png'`、`'application/pdf'`）。 | `string` | - |
| `size` | 文件字节大小。 | `number` | - |
| `isImage` | 显式声明当前条目是否为图片，优先级高于组件级 `isImage` 与内置后缀/MIME 推断。 | `boolean` | - |
| `fit` | 单条目缩略图填充裁剪方式，覆盖组件级 `imageFit`。 | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | - |
| `duration` | 视频时长（秒）。 | `number` | - |
| `file` | 关联的本地原始 `File` 对象。 | `File` | - |
| `response` | 上传成功响应数据。 | `unknown` | - |
| `error` | 上传失败错误信息。 | `unknown` | - |

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-upload-action-size` | `var(--mp-sys-control-touch-target)` | `height`, `width` |
| `--mp-upload-color-active` | `var(--mp-sys-color-action-primary)` | `accent-color`, `border-color` |
| `--mp-upload-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-upload-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-upload-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-upload-card-size` | `calc(var(--mp-sys-control-height-md) * 2)` | `height`, `min-height`, `width` |
| `--mp-upload-disabled-opacity` | `0.56` | `opacity` |
| `--mp-upload-duration-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background` |
| `--mp-upload-duration-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-upload-duration-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-upload-duration-padding` | `var(--mp-sys-space-1) var(--mp-sys-space-2)` | `padding` |
| `--mp-upload-duration-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-upload-error-color` | `var(--mp-sys-color-content-danger)` | `border-color`, `color` |
| `--mp-upload-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-upload-gap` | `var(--mp-sys-space-4)` | `gap` |
| `--mp-upload-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-upload-item-min-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-upload-item-padding` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-upload-progress-height` | `var(--mp-sys-space-2)` | `height` |
| `--mp-upload-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-upload-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color` |
| `--mp-upload-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color` |
| `--mp-upload-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-upload-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-color` |
| `--mp-upload-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color` |
| `--mp-upload-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-color` |
| `--mp-upload-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color` |
| `--mp-upload-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-upload-thumb-size` | `var(--mp-sys-control-height-lg)` | `height`, `width` |
| `--mp-upload-trigger-draggable-min-height` | `calc(var(--mp-sys-control-height-md) * 2)` | `min-height` |
| `--mp-upload-trigger-min-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-upload-trigger-padding-horizontal` | `var(--mp-sys-space-6)` | `padding-inline` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-upload-action-size: var(--mp-sys-control-touch-target);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
