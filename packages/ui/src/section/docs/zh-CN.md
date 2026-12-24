# 分区

```tsx
import { useState } from "react";
import { type SectionVariant } from "@maple-design/ui-react/section";

export default function ShippingSection() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  return <MpSection title="配送地址" description="此订单的收货地点" headingLevel={2} variant={variant}
    showMarker markerPlacement="section" extra={
      <MpSelect
        editMode="direct"
        clearable={false}
        aria-label="分组风格"
        value={variant}
        options={[
          { label: "描边", value: "outline" },
          { label: "浅色", value: "tonal" },
        ]}
        onValueChange={value => setVariant(value === "tonal" ? "tonal" : "outline")}
      />
    }>
    北门前台
  </MpSection>;
}
```
