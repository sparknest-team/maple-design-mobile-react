import { useState } from "react";
import type { SectionVariant } from "@maple-design/ui-react/section";

export default function ShippingSection() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  return <MpSection title={<span>收货地址</span>} description={<em>订单将配送到该地址</em>} headingLevel={2} variant={variant}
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
