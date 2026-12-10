import { useRef, useState } from "react";
import type { CarouselInstance } from "@maple-design/ui-react/carousel";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselChangeEvents() {
  const carouselRef = useRef<CarouselInstance>(null);
  const [change, setChange] = useState<{ next: number; previous: number; manual: boolean }>();
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <MpButton onClick={() => carouselRef.current?.to(1, { event: false })}>Return to first without a change event</MpButton>
        <MpCarousel aria-label="Carousel with an event log" height={128} ref={carouselRef} keyboard onChange={(next, previous, manual) => setChange({ next, previous, manual })}>
          <MpCarousel.Item>Departure</MpCarousel.Item>
          <MpCarousel.Item>Arrival</MpCarousel.Item>
          <MpCarousel.Item>Return</MpCarousel.Item>
        </MpCarousel>
        <output aria-live="polite">{change ? `${change.previous} → ${change.next} (${change.manual ? "manual" : "automatic"})` : "No slide change yet"}</output>
      </section>
    </MpLocaleProvider>
  );
}
