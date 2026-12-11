import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselMousewheel() {
  const [wheel, setWheel] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <MpCheckbox checked={wheel} onChange={value => setWheel(value === true)} editMode="direct">Enable wheel navigation</MpCheckbox>
        <MpCarousel aria-label="Wheel-controlled itinerary" height={128} mousewheel={wheel} loop={false} keyboard>
          <MpCarousel.Item>Departure</MpCarousel.Item>
          <MpCarousel.Item>Arrival</MpCarousel.Item>
          <MpCarousel.Item>Return</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
