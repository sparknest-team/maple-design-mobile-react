## 基础示例

### 基础用法

<demo src="../example/demos/ImageThumbnailDemo.zh-CN.tsx"></demo>

## 图片展示与状态

### 填充模式

<demo src="../example/demos/Fit.zh-CN.tsx"></demo>

### 图片说明与附加内容

<demo src="../example/demos/Caption.zh-CN.tsx"></demo>

### 错误状态

<demo src="../example/demos/ErrorState.zh-CN.tsx"></demo>

### 加载状态

<demo src="../example/demos/Loading.zh-CN.tsx"></demo>

### 懒加载与回退

图片由浏览器调度懒加载。主 URL 失败后尝试一次备用图。

<demo src="../example/demos/LazyAndFallback.zh-CN.tsx"></demo>

## 预览入口与分组

### 禁用预览

<demo src="../example/demos/DisablePreview.zh-CN.tsx"></demo>

### 预览入口与受控

<demo src="../example/demos/PreviewEntry.zh-CN.tsx"></demo>

### 单图 Preview

<demo src="../example/demos/ImagePreviewDemo.zh-CN.tsx"></demo>

### 命令式预览

<demo src="../example/demos/Imperative.zh-CN.tsx"></demo>

### 使用本地路径

项目资源可导入为 URL 后传给 src，也可以使用 public 中的路径。下面的示例通过文件选择器读取本地图片。

<demo src="../example/demos/LocalSource.zh-CN.tsx"></demo>

### 图片预览组

分组按子图片顺序编号。点击第二张缩略图可从第 2 张打开。

<demo src="../example/demos/RegisteredGroup.zh-CN.tsx"></demo>

### 数据驱动预览组

通过 images 传入 URL 列表。图片序号从 1 开始。

<demo src="../example/demos/ImageGalleryDemo.zh-CN.tsx"></demo>

## 预览定制与交互

### 水波与行内

<demo src="../example/demos/RippleInline.zh-CN.tsx"></demo>

### 点击背景层关闭

<demo src="../example/demos/OverlayClose.zh-CN.tsx"></demo>

### 错误时仍显示 Footer

<demo src="../example/demos/KeepFooter.zh-CN.tsx"></demo>

### 自定义预览内容

<demo src="../example/demos/CustomPreview.zh-CN.tsx"></demo>

### 全屏与下载

<demo src="../example/demos/ImageDisplayActions.zh-CN.tsx"></demo>

### 尺寸、圆角与位置

<demo src="../example/demos/Presentation.zh-CN.tsx"></demo>

### 指定挂载容器

预览被挂载到示例中的独立容器。

<demo src="../example/demos/PopupContainer.zh-CN.tsx"></demo>

## 生命周期

### PreviewGroup track lifecycle / 轨道生命周期

<demo src="../example/demos/ImageGroupLifecycle.zh-CN.tsx"></demo>

### 预览交互生命周期

<demo src="../example/demos/ImageInteractionLifecycle.zh-CN.tsx"></demo>

## 保留的实例句柄

### 卸载后调用旧预览句柄

保存句柄并卸载预览，通过旧句柄尝试打开时，请求次数保持为零。重新挂载后可以正常打开。

<demo src="../example/demos/ImagePreviewRetainedHandle.zh-CN.tsx"></demo>
