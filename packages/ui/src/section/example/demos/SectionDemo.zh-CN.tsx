import { useState } from "react";
import type { SectionVariant } from "@maple-design/ui-react/section";

export default function ShippingSection() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  return <MpSection title={<span>收货地址</span>} description={<em>订单将配送到该地址</em>} headingLevel={2} variant={variant}
    showMarker markerPlacement="section" extra={
      <MpRadio.Group
        variant="enclosed"
        size="xs"
        aria-label="分组风格"
        value={variant}
        options={[
          { label: "描边", value: "outline" },
          { label: "浅色", value: "tonal" },
        ]}
        onValueChange={next => setVariant(next === "tonal" ? "tonal" : "outline")}
      />
    }>
    北门前台
  </MpSection>;
}
