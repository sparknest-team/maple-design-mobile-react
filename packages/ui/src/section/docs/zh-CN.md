# 分区

```tsx
import { useState } from "react";
import { type SectionVariant } from "@maple-design/ui-react/section";

export default function ShippingSection() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  return <MpSection title="配送地址" description="此订单的收货地点" headingLevel={2} variant={variant}
    showMarker markerPlacement="section" extra={
      <select aria-label="分组风格" value={variant}
        onChange={event => setVariant(event.target.value === "tonal" ? "tonal" : "outline")}>
        <option value="outline">描边</option>
        <option value="tonal">浅色</option>
      </select>
    }>
    北门前台
  </MpSection>;
}
```
