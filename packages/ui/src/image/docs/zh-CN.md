# 图片预览

- [预览全屏与下载](../example/demos/ImageDisplayActions.zh-CN.tsx)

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
      <button type="button" aria-expanded={open} onClick={() => setOpen(true)}>
        预览路线图
      </button>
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
      <button type="button" aria-expanded={open} onClick={() => setOpen(true)}>打开步道地图</button>
      <button type="button" onClick={() => MpImage.preview({ src: maps[1], previewedImgProps: { alt: "湖畔步道" } })}>预览湖畔地图</button>
      <MpImagePreviewGroup images={maps} open={open} onOpenChange={setOpen} loop
        indicator={({ imageNumber, length }) => <span className="mp-image-preview__indicator" dir="ltr">{imageNumber} / {length}</span>}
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

## 状态与实例方法

| 入口 | 用法 |
| --- | --- |
| Image | 通过 `previewSrc` 指定高清预览图，`fallbackSrc` 指定缩略图加载失败时的替代图。可通过 ref 调用 `showPreview()`。 |
| ImagePreview | 用 `open` 和 `onOpenChange` 控制显隐，也可以用 `defaultOpen` 设置初始状态。ref 提供 open、close、reset、zoomTo、zoomIn、zoomOut、rotateLeft、rotateRight 和 toggleFullscreen。 |
| ImagePreviewGroup | 传入 `images`，或在组件内放置 Image。图片从 1 开始编号。通过 `value` 和 `onChange(next, previous)` 控制选中项。ref 还提供 prev、next 和 to。 |
| Image.preview | 接受图片地址、地址数组或选项对象，在浏览器中返回操作句柄。打开下一组预览后，旧句柄失效。服务提供 close、setDefaultOptions 和 resetDefaultOptions。 |

查看[完整图片示例](examples.zh-CN.md)，包括缩略图状态、预览控制、分组和生命周期。

[API 参考](api.zh-CN.md)
