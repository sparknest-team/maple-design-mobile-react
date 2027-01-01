单图与预览组未设置 `popupContainer` 时均挂载到 body 并覆盖视口；只有显式 `popupContainer={false}` 才原地渲染，需要父容器提供定位和尺寸。预览组仅由当前图片的 load/error 结束加载提示，切回已加载的缓存图片不会残留加载图标。

关闭预览、切换图片或修改循环配置会取消未完成的位移；停用或卸载会停止位移，重新激活时展示当前图片。

## 基础示例

### 基础用法

设置 `src` 即可获得带预览能力的图片组件。

<demo src="../example/demos/ImageThumbnailDemo.zh-CN.tsx"></demo>

## 图片展示与状态

### 填充模式

通过 `objectFit` 控制图片如何适应容器。

<demo src="../example/demos/Fit.zh-CN.tsx"></demo>

### 图片说明与附加内容

比较图片说明和附加内容的位置；预览入口、加载和错误回退保持独立。

<details>
<summary>配置说明与使用限制</summary>

#### 标题与描述

通过 `title`、`description` 和 `footerPosition` 控制说明文案的展示位置。

#### 底部额外内容

通过 `extra` 属性在页脚定制额外内容。

</details>

<demo src="../example/demos/Caption.zh-CN.tsx"></demo>

### 错误状态

图片加载失败时展示默认错误态，也可用 `error` 属性自定义。示例使用损坏的内联图片数据触发解码失败，不发送无效网络请求。

<demo src="../example/demos/ErrorState.zh-CN.tsx"></demo>

### 加载状态

通过 `showLoader` 显示默认加载效果，或通过 `loader` 属性自定义、模拟渐进加载。

<demo src="../example/demos/Loading.zh-CN.tsx"></demo>

### 懒加载与回退

`lazy` 使用原生 `loading="lazy"`；失败时可用 `fallbackSrc` 回退。接入私有对象存储（OSS / S3 临时签名 URL）时，还可配合 `resolveUrl` 实现 403 过期单次自动重签刷新，或在未传初始 `src`（仅存业务 `fileKey`）时结合 `IntersectionObserver` 按需解析缩略图、高清预览图与下载签名地址。

<demo src="../example/demos/LazyAndFallback.zh-CN.tsx"></demo>

## 预览入口与分组

### 禁用预览

设置 `previewDisabled` 后点击图片不会打开预览。

<demo src="../example/demos/DisablePreview.zh-CN.tsx"></demo>

### 预览入口与受控

通过 `previewSrc`、`open` / `onOpenChange` 和 `previewProps` 配置 Image 内嵌预览。

<demo src="../example/demos/PreviewEntry.zh-CN.tsx"></demo>

### 单图 Preview

`ImagePreview` 只接收单个 `src`，负责缩放、旋转、拖拽和全屏等变换。

<demo src="../example/demos/ImagePreviewDemo.zh-CN.tsx"></demo>

### 命令式预览

新的调用替换旧预览时，会清理旧实例并触发其 `onClosed`；与正常关闭一样，每个实例只通知一次，可用于释放 Object URL 等资源。旧句柄不会关闭新预览。若 `onClosed` 内同步打开新预览，保留该新调用，外层调用返回 `undefined`。

命令式 API 对单图和多图返回同一套控制方法。

<demo src="../example/demos/Imperative.zh-CN.tsx"></demo>

### 使用本地路径

在 `.tsx` 文件中，组件属性中的相对路径字符串不会被构建工具当作模块请求自动转换，因此推荐显式导入静态图片资源或使用 `import.meta.url`。下面是常见构建工具的使用方式。

#### Vite

直接将图片资源作为模块导入，或通过 `new URL(..., import.meta.url).href` 解析：

```tsx
import logo from "../../assets/logo.png";

export function LocalImage() {
  return <MpImage src={logo} width={200} alt="Logo" />;
}
```

```tsx
const logoUrl = new URL("../../assets/logo.png", import.meta.url).href;

export default function LocalUrlImage() {
  return <MpImage src={logoUrl} width={200} alt="Logo" />;
}
```

#### Webpack

```tsx
import logo from "../../assets/logo.png";

export function WebpackLocalImage() {
  return <MpImage src={logo} width={200} alt="Logo" />;
}
```

### 图片预览组

`ImagePreviewGroup` 可以收集子 Image，集合状态只由 Group 管理。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。预览集合的上一张/下一张、水平键与滑动沿阅读方向工作，值数组不反转。方向切换取消尚未完成的手势并保持当前图片、缩放与旋转；图片本身和放大后的拖拽坐标不自动镜像。图片序号保持 LTR 数值显示。

<demo src="../example/demos/RegisteredGroup.zh-CN.tsx"></demo>

### 数据驱动预览组

也可以直接传入 `images`，用按钮打开预览。

<demo src="../example/demos/ImageGalleryDemo.zh-CN.tsx"></demo>

## 预览定制与交互

### 水波与行内

`ripple` 开启点击水波；`block` 设为 `false` 时作为行内元素排列。

<demo src="../example/demos/RippleInline.zh-CN.tsx"></demo>

### 点击背景层关闭

通过 `previewProps.overlayClosable` 控制点击图片外的背景层是否关闭预览。左图开启，右图关闭；点击图片本身均不会关闭预览。

<demo src="../example/demos/OverlayClose.zh-CN.tsx"></demo>

### 错误时仍显示 Footer

`hideFooter="never"` 可在加载失败时仍展示底部信息。

<demo src="../example/demos/KeepFooter.zh-CN.tsx"></demo>

### 自定义预览内容

关闭图标、指示器与操作区均可自定义。

<demo src="../example/demos/CustomPreview.zh-CN.tsx"></demo>

### 尺寸、圆角与位置

`width` / `height`、`radius` 和 `objectPosition` 控制几何与裁切位置。

<demo src="../example/demos/Presentation.zh-CN.tsx"></demo>

### 指定挂载容器

通过 `previewProps.popupContainer` 把预览挂载到指定节点。

<demo src="../example/demos/PopupContainer.zh-CN.tsx"></demo>

## 生命周期

### PreviewGroup track lifecycle / 轨道生命周期

<demo src="../example/demos/ImageGroupLifecycle.zh-CN.tsx"></demo>

展示图片，支持说明、加载回退与预览。两端示例分组一致。

单图与预览组未设置 `popupContainer` 时均挂载到 body 并覆盖视口；只有显式 `false` 才原地渲染，需要父容器提供定位和尺寸。预览组仅由当前图片的 load/error 结束加载提示，切回已加载的缓存图片不会残留加载图标。

### 预览交互生命周期

<demo src="../example/demos/ImageInteractionLifecycle.zh-CN.tsx"></demo>
