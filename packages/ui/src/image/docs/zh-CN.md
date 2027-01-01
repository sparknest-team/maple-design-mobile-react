# 图片预览

- [图片预览手势生命周期](../example/demos/ImageInteractionLifecycle.zh-CN.tsx)
- [预览组切换与重排](../example/demos/ImageGroupLifecycle.zh-CN.tsx)

打开路线图后，可以用工具栏放大、缩小或恢复原始大小。按 Escape 或点击关闭按钮返回。示例内含图片，可直接复制使用。

```tsx
import { useState } from "react";

const routeMap = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#e1f3ec"/><path d="M40 140h100V50h140" fill="none" stroke="#266050" stroke-width="8"/><g fill="#266050"><circle cx="40" cy="140" r="10"/><circle cx="280" cy="50" r="10"/></g></svg>'
);

export default function RoutePreview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton aria-expanded={open} onClick={() => setOpen(true)}>
        预览路线图
      </MpButton>
      <MpImagePreview
        src={routeMap}
        open={open}
        onOpenChange={setOpen}
        previewedImgProps={{ alt: "车站到公园的路线" }}
        actionsLayout={["zoomIn", "zoomOut", "originalSize"]}
      />
    </>
  );
}
```

## 步道地图集

用左右按钮切换地图，也可以点击湖畔地图按钮，通过命令式入口单独打开预览。

```tsx
import { useState } from "react";

function mapImage(line: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160"><rect width="240" height="160" fill="#e6f4e8"/><path d="${line}" fill="none" stroke="${color}" stroke-width="8"/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
const maps = [
  mapImage("M30 125h85V35h95", "#276251"),
  mapImage("M30 40h65v65h115", "#325e9c"),
];

export default function TrailMaps() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton aria-expanded={open} onClick={() => setOpen(true)}>打开步道地图</MpButton>
      <MpButton onClick={() => MpImage.preview({ src: maps[1], previewedImgProps: { alt: "湖畔步道" } })}>预览湖畔地图</MpButton>
      <MpImagePreviewGroup images={maps} open={open} onOpenChange={setOpen} loop
        indicator={({ index, length }) => <span className="mp-image-preview__indicator" dir="ltr">{index + 1} / {length}</span>}
      />
    </>
  );
}
```

## 缩略图与自定义操作

打开色样后，点击色值按钮即可查看颜色代码。缩略图使用 Image 上的图片属性，放大图使用 previewedImgProps。

```tsx
import { useState } from "react";

const swatch = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#36765b"/></svg>'
);

export default function FabricSample() {
  const [details, setDetails] = useState(false);
  return (
    <MpImage src={swatch} width={120} height={80} footerPosition="outer"
      alt="绿色布料色样"
      title="森林绿"
      previewedImgProps={{ alt: "放大的绿色布料色样" }}
      previewProps={{ actionsLayout: ["zoomIn"], extra: details && <output style={{ position: "absolute", top: 12, left: 12, background: "white", color: "black" }}>#36765b</output> }}
      previewActions={<MpImagePreviewAction name="色值" aria-pressed={details} onClick={() => setDetails(!details)}>
        色值
      </MpImagePreviewAction>}
    />
  );
}
```

## 私有存储动态换签与下载守卫

接入私有对象存储（OSS / S3 / MinIO 临时签名 URL）时，`src` 与 `previewSrc` 保持纯字符串：有初始短期 URL 时首屏零额外请求直出，预览弹窗反复开关期间自动复用已解析地址，仅在 403 过期触发 `onError` 时自动调用 `resolveUrl` 单次刷新重试；无初始 `src`（仅保存业务 `fileKey`）时按 `action`（`"thumbnail"` / `"preview"` / `"download"`）按需换签（配合 `lazy` 时待进入视口才解析缩略图）。

点击预览工具栏下载按钮时，可通过 `beforeDownload` 执行异步权限校验或通过 `fetch + Blob` / App `JSBridge` 自定义接管（返回 `false` 终止内置 `<a>` 下载且不触发 `onDownload`，Promise 等待期间下载按钮自动禁用防重）；内置下载完成后通过纯通知事件 `onDownload` 上报无损埋点。注意浏览器对未携带 `Content-Disposition: attachment` 的跨域图片 URL 会忽略 `<a download>`，跨域对象存储场景推荐在 `beforeDownload` 中通过 `fetch -> Blob` 保存本地并返回 `false`。

## 状态与实例方法

| 入口 | 用法 |
| --- | --- |
| Image | 通过 `previewSrc` 指定高清预览图，`fallbackSrc` 指定缩略图加载失败时的替代图，`resolveUrl` / `beforeDownload` / `onDownload` 处理动态换签与下载守卫并自动桥接至预览层。可通过 ref 调用 `showPreview()`。 |
| ImagePreview | 用 `open` 和 `onOpenChange` 控制显隐，也可以用 `defaultOpen` 设置初始状态；支持 `resolveUrl`、`beforeDownload` 与 `onDownload`。ref 提供 open、close、reset、zoomTo、zoomIn、zoomOut、rotateLeft、rotateRight 和 toggleFullscreen。 |
| ImagePreviewGroup | 传入 `images`，或在组件内放置 Image。图片索引从 0 开始计数，`actions` / `extra` 插槽以及 `resolveUrl` / `beforeDownload` / `onDownload` 均携带 0 基 `index`。通过 `value` 和 `onChange(next, previous)` 控制选中项。ref 还提供 prev、next 和 to。 |
| Image.preview | 接受图片地址、地址数组或选项对象（单图模式自动将 `resolveUrl` / `beforeDownload` / `onDownload` 的 `index` 适配为 `0`），在浏览器中返回操作句柄。打开下一组预览后，旧句柄失效。服务提供 close、setDefaultOptions 和 resetDefaultOptions。 |

查看[完整图片示例](examples.zh-CN.md)，包括缩略图状态、预览控制、分组和生命周期。

[API 参考](api.zh-CN.md)
