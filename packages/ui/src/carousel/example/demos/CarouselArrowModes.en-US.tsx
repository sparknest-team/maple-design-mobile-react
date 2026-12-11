import { useState } from "react";
import type { CarouselArrowType } from "@maple-design/ui-react/carousel";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselArrowModes() {
  const [arrows, setArrows] = useState<CarouselArrowType>("always");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <div>
          <span>Show arrows</span>{" "}
          <MpRadio.Group aria-label="Show arrows" value={arrows} onChange={value => setArrows(value as CarouselArrowType)}>
            <MpRadio value="always">Always</MpRadio>
            <MpRadio value="hover">Hover or focus</MpRadio>
            <MpRadio value="never">Never</MpRadio>
          </MpRadio.Group>
        </div>
        <MpCarousel aria-label="Carousel with configurable arrows" height={128} showArrow={arrows} keyboard>
          <MpCarousel.Item>Departure</MpCarousel.Item>
          <MpCarousel.Item>Arrival</MpCarousel.Item>
          <MpCarousel.Item>Return</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
