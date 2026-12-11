import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselAutoPlay() {
  const [playing, setPlaying] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">Autoplay</MpCheckbox>
        <MpCarousel aria-label="Timed itinerary" height={128} autoPlay={playing ? 1400 : false} loop={false} keyboard>
          <MpCarousel.Item>Departure</MpCarousel.Item>
          <MpCarousel.Item>Arrival</MpCarousel.Item>
          <MpCarousel.Item>Return</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
