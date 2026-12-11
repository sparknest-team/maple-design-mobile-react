# 发货清单

```tsx
import { useState } from "react";

const seal = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="20"><rect width="48" height="20" rx="3" fill="#2369ab"/><path d="m7 10 4 4 8-9" fill="none" stroke="white" stroke-width="3"/></svg>'
);

export default function ShipmentManifest() {
  const [repeat, setRepeat] = useState(true);
  const [image, setImage] = useState(false);
  const [grayscale, setGrayscale] = useState(false);
  const [rotated, setRotated] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={repeat} onChange={event => setRepeat(event.target.checked)} />
        重复水印
      </label>
      <label>
        <input type="checkbox" checked={image} onChange={event => setImage(event.target.checked)} />
        使用验货章
      </label>
      <label>
        <input type="checkbox" checked={grayscale} onChange={event => setGrayscale(event.target.checked)} />
        灰度
      </label>
      <label>
        <input type="checkbox" checked={rotated} onChange={event => setRotated(event.target.checked)} />
        旋转水印
      </label>
      <MpWatermark image={image ? seal : undefined} grayscale={grayscale} rotate={rotated ? -22 : 0} content="内部预览" repeat={repeat} style={{minHeight: 180}}>
        <h3>发货清单</h3>
      </MpWatermark>
    </>
  );
}
```
