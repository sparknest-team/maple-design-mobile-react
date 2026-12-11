import { useState } from "react";
import type { CarouselIndicatorType, CarouselIndicatorPosition } from "@maple-design/ui-react/carousel";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselIndicatorModes() {
  const [type, setType] = useState<CarouselIndicatorType>("dot");
  const [position, setPosition] = useState<CarouselIndicatorPosition>("bottom");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <div>
          <span>Indicator style</span>{" "}
          <MpRadio.Group aria-label="Indicator style" value={type} onChange={value => setType(value as CarouselIndicatorType)}>
            <MpRadio value="dot">Dot</MpRadio>
            <MpRadio value="line">Line</MpRadio>
            <MpRadio value="slider">Slider</MpRadio>
          </MpRadio.Group>
        </div>{" "}
        <div>
          <span>Indicator position</span>{" "}
          <MpRadio.Group aria-label="Indicator position" value={position} onChange={value => setPosition(value as CarouselIndicatorPosition)}>
            <MpRadio value="bottom">Bottom</MpRadio>
            <MpRadio value="top">Top</MpRadio>
            <MpRadio value="left">Left</MpRadio>
            <MpRadio value="right">Right</MpRadio>
            <MpRadio value="outer">Outside</MpRadio>
          </MpRadio.Group>
        </div>
        <MpCarousel aria-label="Indicator layout" height={128} indicatorType={type} indicatorPosition={position} showArrow="never">
          <MpCarousel.Item>Departure</MpCarousel.Item>
          <MpCarousel.Item>Arrival</MpCarousel.Item>
          <MpCarousel.Item>Return</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
