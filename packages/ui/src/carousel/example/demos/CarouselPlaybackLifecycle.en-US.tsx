import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselPlaybackLifecycle() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(1);
  const [changes, setChanges] = useState(0);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">Autoplay</MpCheckbox>
          <MpCheckbox checked={visible} onChange={value => setVisible(value === true)} editMode="direct">Show carousel</MpCheckbox>
          <MpCheckbox checked={mounted} onChange={value => setMounted(value === true)} editMode="direct">Mount carousel</MpCheckbox>
        </div>
        <output aria-live="polite">Current slide {current} · Changes {changes}</output>
        <div hidden={!visible}>
          {mounted && (
            <MpCarousel aria-label="Carousel lifecycle" height={128} value={current} onValueChange={setCurrent} keyboard moveSpeed={600} autoPlay={playing ? { interval: 1200 } : false} onChange={() => setChanges(total => total + 1)}>
              <MpCarousel.Item>Departure</MpCarousel.Item>
              <MpCarousel.Item>Arrival</MpCarousel.Item>
              <MpCarousel.Item>Return</MpCarousel.Item>
            </MpCarousel>
          )}
        </div>
      </section>
    </MpLocaleProvider>
  );
}
