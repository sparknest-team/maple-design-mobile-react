import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselHoverIndicators() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCarousel aria-label="Hover to select a slide" height={128} trigger="hover" showArrow="never" indicatorType="line" keyboard>
        <MpCarousel.Item>Departure</MpCarousel.Item>
        <MpCarousel.Item>Arrival</MpCarousel.Item>
        <MpCarousel.Item>Return</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
