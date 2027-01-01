通过点击或拖拽选择文件，支持图片列表、预览和受控上传。示例默认使用本地文件与模拟请求。

## 基础示例

### 基础用法

选择一个或多个本地文件，列表会随添加和删除更新。未配置 `request` 时仅读取文件，保持 `ready` 状态不发送请求。

<demo src="../example/demos/Basic.zh-CN.tsx"></demo>

### 列表展示方式

切换 `text`、`picture` 和 `picture-card`，对比同一份文件列表的三种布局。添加或删除文件后再切换，已选文件保持不变。

<demo src="../example/demos/ListTypes.zh-CN.tsx"></demo>

### 上传入口位置

切换上传入口位于文件列表之前或之后，再对比三种列表类型。默认入口位于列表之后；切换入口位置时，已选文件和文件顺序保持不变。

<demo src="../example/demos/TriggerPosition.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 选择与校验

### 拖拽上传

点击区域选择图片，或将图片拖入区域；添加后点击缩略图预览。触屏设备可使用点击选择。

<demo src="../example/demos/DragAndDrop.zh-CN.tsx"></demo>

### 文件类型、数量与大小

仅接受图片，最多 3 张、每张不超过 2 MiB。拒绝时显示原因；满额后删除一张即可继续添加。

<demo src="../example/demos/Validation.zh-CN.tsx"></demo>

### 单文件与替换

设置 `maxFiles={1}` 与 `reupload`，点击文件上的替换按钮更换图片。替换成功后仍只有一个文件。

<demo src="../example/demos/Replacement.zh-CN.tsx"></demo>

### 选择文件夹

选择文件夹后查看其中的文件；普通多选入口用于不支持文件夹选择的浏览器或移动设备。

选择照片时设置 `accept="image/*"`；不设置 `capture` 或设置 `capture={false}` 可保留系统文件 / 相册入口。仅在需要直接拍照时使用 `capture`，具体可用入口由设备和浏览器决定。

<demo src="../example/demos/Directory.zh-CN.tsx"></demo>

## 预览与状态

### 图片与视频预览

预置图片可直接预览（列表缩略图优先使用 `thumbnailUrl`，大图查看器优先使用原图 `url` 并支持通过 `previewProps` 定制工具栏）；选择本地视频后点击缩略图播放（视频仅在提供 `thumbnailUrl` 封面时在卡片内渲染图片，且不会混入图片预览组）。关闭预览开关可禁止内置预览；私有存储附件可通过 `resolveUrl`、`beforePreview`、`beforeDownload` 与 `onDownload` 构成按需换签、异步拦截接管与事后埋点闭环。

<demo src="../example/demos/Media.zh-CN.tsx"></demo>

### 只读、禁用与纯阅读

在同一份数据上切换可编辑、只读、禁用和纯阅读。只读保留预览，禁用阻止交互；纯阅读展示文件值而不显示上传编辑器。

<demo src="../example/demos/States.zh-CN.tsx"></demo>

### 自定义入口与预览

用 `renderTrigger` 和 `renderRemoveButton` 定制入口与删除操作，通过 `onPreview` 回调打开自定义预览 Dialog。

<demo src="../example/demos/CustomSurface.zh-CN.tsx"></demo>

## 上传流程

### 手动上传、进度与重试

选择文件或加入示例文件，再点击开始上传。上传中可取消；开启模拟失败后，首次失败可通过重试恢复。本例使用本地定时器模拟请求。

`beforeUpload` 返回 `false` 或兑现为 `false` 属于业务否决：不发起请求，文件保持 `ready`，不触发 `onError` 或 `onRejected`。同步抛错或 Promise 拒绝属于准备异常：不发起请求，文件变为 `error`，通过已有 `onError(item)` 回调报告一次，原始原因保存在 `item.error`。该回调覆盖准备和传输失败，并不代表已经发送 HTTP 请求。两种结果都允许后续以合法守卫结果重新提交；普通通知返回的 Promise 不延长准备任务，旧尝试或取消后的异常不得报告为新错误。

<demo src="../example/demos/Manual.zh-CN.tsx"></demo>

### 删除前确认

点击删除先打开确认框，取消会保留文件，确认后才从列表移除。

<demo src="../example/demos/ConfirmRemove.zh-CN.tsx"></demo>

### 由业务管理上传状态

通过 `onRead` 回调接管进度和结果。加入示例文件、模拟完成，观察受控列表变化；本例不使用内置请求。

<demo src="../example/demos/ExternalQueue.zh-CN.tsx"></demo>

## 业务组合

### 外置上传按钮

隐藏内置入口，由外部按钮调用 `chooseFile()`。切换按钮位于列表之前或之后，不改变文件列表。

<demo src="../example/demos/ExternalTrigger.zh-CN.tsx"></demo>

### Dialog 中上传

点击按钮打开 Dialog，在弹窗内选择或拖入图片并预览。关闭后保留已选文件，再次打开可以继续操作。

<demo src="../example/demos/DialogUpload.zh-CN.tsx"></demo>

### 接入剪贴板图片

将图片粘贴到输入区域，通过 `useUploader.addFiles` 复用文件读取与校验；普通文本仍按原生输入处理。

<demo src="../example/demos/ClipboardImages.zh-CN.tsx"></demo>
