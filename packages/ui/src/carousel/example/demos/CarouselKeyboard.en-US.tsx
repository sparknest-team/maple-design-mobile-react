import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselKeyboard() {
  const [rtl, setRtl] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <MpCheckbox checked={rtl} onChange={value => setRtl(value === true)} editMode="direct">Right to left</MpCheckbox>
        <div dir={rtl ? "rtl" : "ltr"}>
          <MpCarousel aria-label="Keyboard itinerary" height={128} keyboard loop={false}>
            <MpCarousel.Item>Departure</MpCarousel.Item>
            <MpCarousel.Item>Arrival</MpCarousel.Item>
            <MpCarousel.Item>Return</MpCarousel.Item>
          </MpCarousel>
        </div>
      </section>
    </MpLocaleProvider>
  );
}
