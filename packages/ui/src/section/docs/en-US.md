# Section

```tsx
import { useState } from "react";
import { type SectionVariant } from "@maple-design/ui-react/section";

export default function ShippingSection() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  return <MpSection title="Shipping address" description="Where this order will be delivered" headingLevel={2} variant={variant}
    showMarker markerPlacement="section" extra={
      <MpSelect
        editMode="direct"
        clearable={false}
        aria-label="Section style"
        value={variant}
        options={[
          { label: "Outline", value: "outline" },
          { label: "Tonal", value: "tonal" },
        ]}
        onValueChange={value => setVariant(value === "tonal" ? "tonal" : "outline")}
      />
    }>
    North entrance, reception
  </MpSection>;
}
```
