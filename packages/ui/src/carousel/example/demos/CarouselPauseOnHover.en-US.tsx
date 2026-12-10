import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselPauseOnHover() {
  const [playing, setPlaying] = useState(false);
  const [pause, setPause] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">Start playback</MpCheckbox>{" "}
        <MpCheckbox checked={pause} onChange={value => setPause(value === true)} editMode="direct">Pause on hover</MpCheckbox>
        <MpCarousel aria-label="Carousel that pauses on hover" height={128} autoPlay={playing ? { interval: 1500, hoverToPause: pause } : false} keyboard>
          <MpCarousel.Item>Departure</MpCarousel.Item>
          <MpCarousel.Item>Arrival</MpCarousel.Item>
          <MpCarousel.Item>Return</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
