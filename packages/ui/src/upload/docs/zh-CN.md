# Upload 上传

从 `@maple-design/ui-react/upload` 或包根导入 `Upload` 和 `uploadProps`。按需使用时导入 `@maple-design/ui-react/upload/style`。

## 选择与显示附件

使用 `value` 和 `onChange` 管理受控文件列表，或使用 `defaultValue` 设置初始列表。每个文件用稳定的 `uid` 标识。`autoUpload={false}` 允许先选择附件，再通过实例的 `submit()` 开始上传。[手动上传示例](../example/demos/Manual.zh-CN.tsx)

`triggerPosition="before"` 将选择按钮放在列表之前，默认位置为 `"after"`。顺序也适用于键盘导航。`elevation={true}` 为选择按钮和默认文件项设置 2 级阴影，也可以传入数值。`ripple={false}` 可关闭选择按钮的按压效果。

自定义按钮可通过 `renderTrigger` 获得 `chooseFile`、`disabled` 和 `describedBy`。如果首次渲染就包含按钮，设置 `initialTriggerInteractive`，让嵌套按钮接管键盘和鼠标操作。

通过 `renderRemoveButton={({ file, index, remove }) => …}` 自定义每项的删除按钮。`await remove()` 会等待 `beforeRemove` 完成，受控列表由父组件接受新的 `value` 后更新。`showRemoveButton={false}` 会隐藏此操作。

## 配置默认值

在应用入口调用 `Upload.setPropsDefaults({ maxFiles: 3, triggerPosition: "before" })`。组件上显式传入的属性优先。传入 `{ maxFiles: undefined, triggerPosition: undefined }` 恢复内置默认值。`uploadProps.defaultValue.default()` 每次返回一个新的空列表。

## 弹层编辑

设置 `editMode="popup"` 后，选择、移除和清空附件都先更新草稿。确认后才触发模型更新，取消会保留原附件。文件准备期间仍可取消。若要延后网络上传，请设置 `autoUpload={false}`。[查看完整示例](examples.zh-CN.md)

图片列表卡片优先展示 `thumbnailUrl`，而内置 `ImagePreviewGroup` 大图预览组优先使用清单内每张图片的高清原图 `url`，省略时回退使用 `thumbnailUrl`。当清单中没有可组成预览组的图片时，调用 `preview(file)` 会显示该文件的 `url`（或经 `resolveUrl` 解析出的预览地址）。

编辑器打开时，实例方法 `getFiles()` 读取草稿。编辑器关闭后，该方法读取已保存的附件。使用受控 `value` 时，父组件可以接受变更、调整文件名，也可以保留原清单。

可以在同一个 Upload 挂载期间保存实例方法。再次打开编辑器后，已保存的 `remove(file)` 会操作新的草稿。关闭时尚未完成的移除确认不会修改已保存的附件，也不会影响下一次打开的草稿。

开启自动上传时，可以在 `onRead(file)` 中调用实例的 `abort(file)`，让该文件暂缓发送。同批其他文件会继续上传。之后调用 `submit(file)` 即可单独发送保留的文件。

## 剪贴板与受控上传

使用 `useUploader.addFiles()` 处理剪贴板里的文件，普通文本继续按原生方式粘贴。受控文件在父组件接纳后才自动上传；显式移除、重置或卸载可释放未接纳文件的本地预览地址。替换被接纳后才取消旧请求。 [查看双语预览](#components/upload)

## 隐藏与重试

React 19.2 的 `Activity` 隐藏上传区时中止进行中的请求。恢复显示后，中断的文件可重试。旧请求的结果不会覆盖新尝试；外部已经更新的文件状态会被保留。 [查看中英文示例](#components/upload)

## 选择和拖放文件

从文件选择器或拖放获取的文件先按 `accept` 筛选。`beforeAdd` 只收到通过筛选的文件。回调异步失败时，`onRejected` 同时报告原始文件类型拒绝和此次 `beforeAdd` 拒绝。使用 `addFiles` 提交的文件仍可在 `beforeAdd` 中转换，转换后的文件再按 `accept` 验证。 [文件校验示例](../example/demos/Validation.zh-CN.tsx)

## 私有存储动态签名与预览/下载守卫

附件保存在 OSS / S3 / MinIO 时，`UploadFileItem.url` 与 `thumbnailUrl` 保持纯字符串，通过 `resolveUrl(file, { action })`、`beforePreview`、`beforeDownload` 与 `previewProps` 协同完成换签与动作守卫：

- **图片识别优先级**：`file.isImage` > 组件 `isImage` > 内置推断（`type: 'image/*'` 或图片后缀 > `.pdf` 等明确非图片 MIME/后缀 > `picture` / `picture-card` 模式下无后缀纯 ID 条目默认按图片探测，加载失败自动回退为文件占位符）。
- **按需解析与缓存**：无初始 URL 的图片项挂载时解析 `thumbnail`，并在预览弹窗反复开关期间复用已解析的 `preview` 地址（403 `onError` 时单次重签）；非图片文件挂载零请求，仅在点击预览或下载时按需解析。
- **预览分流**：`beforePreview` 返回 `false` 可自定义接管（等待期间自动置 `aria-busy` 防重且不触发 `onPreview`）；内置预览将图片送入 `ImagePreviewGroup`、视频送入视频弹层、其他文件（如 PDF）通过 `window.open` 在新标签页打开。
- **跨域下载**：浏览器对未返回 `Content-Disposition: attachment` 的跨域地址会忽略 `<a download>`；跨域 OSS 或二进制流下载请在 `beforeDownload` 中通过 `fetch/axios -> Blob -> return false` 保存本地，同时避免误报 `onDownload` 埋点。

查看[完整示例](examples.zh-CN.md)，包括文件选择、替换、预览、受控队列和确认。

[API 参考](api.zh-CN.md)
