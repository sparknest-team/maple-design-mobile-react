import { useState } from "react";
import type { SectionVariant } from "@maple-design/ui-react/section";

export default function ShippingSection() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  return <MpSection title={<span>Shipping address</span>} description={<em>Where this order will be delivered</em>} headingLevel={2} variant={variant}
    showMarker markerPlacement="section" extra={
      <select aria-label="Section style" value={variant}
        onChange={event => setVariant(event.target.value === "tonal" ? "tonal" : "outline")}>
        <option value="outline">Outline</option>
        <option value="tonal">Tonal</option>
      </select>
    }>
    North entrance, reception
  </MpSection>;
}
