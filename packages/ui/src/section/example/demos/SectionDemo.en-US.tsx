import { useState } from "react";
import type { SectionVariant } from "@maple-design/ui-react/section";

export default function ShippingSection() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  return <MpSection title={<span>Shipping address</span>} description={<em>Where this order will be delivered</em>} headingLevel={2} variant={variant}
    showMarker markerPlacement="section" extra={
      <MpRadio.Group
        variant="enclosed"
        size="xs"
        aria-label="Section style"
        value={variant}
        options={[
          { label: "Outline", value: "outline" },
          { label: "Tonal", value: "tonal" },
        ]}
        onValueChange={next => setVariant(next === "tonal" ? "tonal" : "outline")}
      />
    }>
    North entrance, reception
  </MpSection>;
}
