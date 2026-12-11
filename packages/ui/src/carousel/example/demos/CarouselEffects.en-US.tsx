import { useState } from "react";
import type { CarouselEffect } from "@maple-design/ui-react/carousel";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselEffects() {
  const [effect, setEffect] = useState<CarouselEffect>("slide");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <div>
          <span>Transition effect</span>{" "}
          <MpRadio.Group aria-label="Transition effect" value={effect} onChange={value => setEffect(value as CarouselEffect)}>
            <MpRadio value="slide">Slide</MpRadio>
            <MpRadio value="fade">Fade</MpRadio>
            <MpRadio value="card">Card</MpRadio>
          </MpRadio.Group>
        </div>
        <MpCarousel aria-label="Carousel transition effects" height={128} effect={effect} moveSpeed={320} transitionTimingFunction="ease-in-out" keyboard>
          <MpCarousel.Item>Departure</MpCarousel.Item>
          <MpCarousel.Item>Arrival</MpCarousel.Item>
          <MpCarousel.Item>Return</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
