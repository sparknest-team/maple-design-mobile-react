## 基础示例

### 基础用法

<demo src="../example/demos/Basic.zh-CN.tsx"></demo>

### 列表展示方式

<demo src="../example/demos/ListTypes.zh-CN.tsx"></demo>

### 上传入口位置

<demo src="../example/demos/TriggerPosition.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 选择与校验

### 拖拽上传

<demo src="../example/demos/DragAndDrop.zh-CN.tsx"></demo>

### 文件类型、数量与大小

仅接受图片，最多 3 张，每张不超过 2 MiB。

<demo src="../example/demos/Validation.zh-CN.tsx"></demo>

### 单文件与替换

列表达到上限时，替换入口仍可用。选择成功后保留原来的列表位置。

<demo src="../example/demos/Replacement.zh-CN.tsx"></demo>

### 选择文件夹

<demo src="../example/demos/Directory.zh-CN.tsx"></demo>

## 预览与状态

### 图片与视频预览

可选择本地图片或视频。点击已读取的缩略图打开预览。

<demo src="../example/demos/Media.zh-CN.tsx"></demo>

### 只读、禁用与纯阅读

切到只读时仍可下载示例文件。切到禁用后，下载操作不可用。

<demo src="../example/demos/States.zh-CN.tsx"></demo>

### 自定义入口与预览

<demo src="../example/demos/CustomSurface.zh-CN.tsx"></demo>

## 上传流程

### 手动上传、进度与重试

选择文件或加入示例文件，再手动开始上传。可取消传输，也可模拟首次失败后点击重试。

<demo src="../example/demos/Manual.zh-CN.tsx"></demo>

### 删除前确认

<demo src="../example/demos/ConfirmRemove.zh-CN.tsx"></demo>

### 由业务管理上传状态

<demo src="../example/demos/ExternalQueue.zh-CN.tsx"></demo>

## 业务组合

### 外置上传按钮

<demo src="../example/demos/ExternalTrigger.zh-CN.tsx"></demo>

### Dialog 中上传

<demo src="../example/demos/DialogUpload.zh-CN.tsx"></demo>

### 接入剪贴板图片

<demo src="../example/demos/ClipboardImages.zh-CN.tsx"></demo>

## 更多示例

### 筛选后异步审批

<demo src="../example/demos/InvoiceIntake.zh-CN.tsx"></demo>

### 附件预览与提交数量

<demo src="../example/demos/UploadDemo.zh-CN.tsx"></demo>

### 触发区外的帮助

帮助文案通过 Portal 渲染在上传触发区之外。点击文案时请求次数保持为零。帮助区按钮直接调用 `chooseFile`，点击上传触发区会执行 `requestChoose`。

<demo src="../example/demos/PortalTriggerHelp.zh-CN.tsx"></demo>

### 隐藏时取消和重试

<demo src="../example/demos/UploadPauseAndRetry.zh-CN.tsx"></demo>

### 确认期间替换附件

先点击删除发票草稿，再替换为正式发票并点击删除。草稿和正式发票可以分别确认，只有确认正式发票时才会删除当前附件。

<demo src="../example/demos/ReplacePendingRemoval.zh-CN.tsx"></demo>

### 接纳或丢弃上传提议

业务接受新文件后才提交，拒绝时保留已确认的列表。

<demo src="../example/demos/StagedUpload.zh-CN.tsx"></demo>

### 保存与取消附件草稿

确认后保存草稿，取消保留原值。

<demo src="../example/demos/UploadEditorDemo.zh-CN.tsx"></demo>

### 预览指定图片

打开所选的绿色图片，可从预览组查看蓝色图片。打开外部橙色图片时，单独显示该图。

<demo src="../example/demos/UploadExactPreview.zh-CN.tsx"></demo>

### 恢复本地图片预览

此示例使用 React 19.2。添加一张本地图片，隐藏再恢复附件区。打开原图的预览，再移除文件即可释放本地地址。

<demo src="../example/demos/UploadRetainedLocalImage.zh-CN.tsx"></demo>
