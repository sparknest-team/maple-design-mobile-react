# Upload 上传

从 `@maple-design/ui-react/upload` 或包根导入 `Upload` 和 `uploadProps`。按需使用时导入 `@maple-design/ui-react/upload/style`。

## 选择与显示附件

使用 `value` 和 `onValueChange` 管理受控文件列表，或使用 `defaultValue` 设置初始列表。每个文件用稳定的 `uid` 标识。`autoUpload={false}` 允许先选择附件，再通过实例的 `submit()` 开始上传。[完整报销附件示例](../example/demos/UploadDemo.zh-CN.tsx)

`triggerPosition="before"` 将选择按钮放在列表之前，默认位置为 `"after"`。顺序也适用于键盘导航。`elevation={true}` 为选择按钮和默认文件项设置 2 级阴影，也可以传入数值。`ripple={false}` 可关闭选择按钮的按压效果。

自定义按钮可通过 `renderTrigger` 获得 `chooseFile`、`disabled` 和 `describedBy`。如果首次渲染就包含按钮，设置 `initialTriggerInteractive`，让嵌套按钮接管键盘和鼠标操作。

通过 `renderRemoveButton={({ file, index, remove }) => …}` 自定义每项的删除按钮。`await remove()` 会等待 `beforeRemove` 完成，受控列表由父组件接受新的 `value` 后更新。`showRemoveButton={false}` 会隐藏此操作。

## 配置默认值

在应用入口调用 `Upload.setPropsDefaults({ maxFiles: 3, triggerPosition: "before" })`。组件上显式传入的属性优先。传入 `{ maxFiles: undefined, triggerPosition: undefined }` 恢复内置默认值。`uploadProps.defaultValue.default()` 每次返回一个新的空列表。

## 弹层编辑

设置 `editMode="popup"` 后，选择、移除和清空附件都先更新草稿。确认后才触发模型更新，取消会保留原附件。文件准备期间仍可取消。若要延后网络上传，请设置 `autoUpload={false}`。[完整报销材料示例](../example/demos/UploadEditorDemo.zh-CN.tsx)

图片预览组优先使用清单内每张图片的 `thumbnailUrl`，省略时使用 `url`。当清单中没有可组成预览组的图片时，调用 `preview(file)` 会显示该文件的 `url`。

编辑器打开时，实例方法 `getFiles()` 读取草稿。编辑器关闭后，该方法读取已保存的附件。使用受控 `value` 时，父组件可以接受变更、调整文件名，也可以保留原清单。

可以在同一个 Upload 挂载期间保存实例方法。再次打开编辑器后，已保存的 `remove(file)` 会操作新的草稿。关闭时尚未完成的移除确认不会修改已保存的附件，也不会影响下一次打开的草稿。

开启自动上传时，可以在 `onRead(file)` 中调用实例的 `abort(file)`，让该文件暂缓发送。同批其他文件会继续上传。之后调用 `submit(file)` 即可单独发送保留的文件。

## 剪贴板与受控上传

使用 `useUploader.addFiles()` 处理剪贴板里的文件，普通文本继续按原生方式粘贴。受控文件在父组件接纳后才自动上传；显式移除、重置或卸载可释放未接纳文件的本地预览地址。替换被接纳后才取消旧请求。 [查看双语预览](#components/upload)

## 隐藏与重试

React 19.2 的 `Activity` 隐藏上传区时中止进行中的请求。恢复显示后，中断的文件可重试。旧请求的结果不会覆盖新尝试；外部已经更新的文件状态会被保留。 [查看中英文示例](#components/upload)

## 选择和拖放文件

从文件选择器或拖放获取的文件先按 `accept` 筛选。`beforeAdd` 只收到通过筛选的文件。回调异步失败时，`onRejected` 同时报告原始文件类型拒绝和此次 `beforeAdd` 拒绝。使用 `addFiles` 提交的文件仍可在 `beforeAdd` 中转换，转换后的文件再按 `accept` 验证。 [报销附件示例](../example/demos/InvoiceIntake.zh-CN.tsx)

查看[完整示例](examples.zh-CN.md)，包括文件选择、替换、预览、受控队列和确认。

[API 参考](api.zh-CN.md)
