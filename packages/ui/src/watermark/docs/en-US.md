# Shipment manifest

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
      <MpSpace wrap size="12px">
        <MpCheckbox checked={repeat} onValueChange={next => setRepeat(next === true)}>
          Repeat watermark
        </MpCheckbox>
        <MpCheckbox checked={image} onValueChange={next => setImage(next === true)}>
          Use inspection stamp
        </MpCheckbox>
        <MpCheckbox checked={grayscale} onValueChange={next => setGrayscale(next === true)}>
          Grayscale
        </MpCheckbox>
        <MpCheckbox checked={rotated} onValueChange={next => setRotated(next === true)}>
          Rotate watermark
        </MpCheckbox>
      </MpSpace>
      <MpWatermark image={image ? seal : undefined} grayscale={grayscale} rotate={rotated ? -22 : 0} content="Internal preview" repeat={repeat} style={{minHeight: 180}}>
        <h3>Shipment manifest</h3>
      </MpWatermark>
    </>
  );
}
```
