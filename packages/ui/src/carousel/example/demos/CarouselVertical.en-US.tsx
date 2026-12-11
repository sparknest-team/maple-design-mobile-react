import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselVertical() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCarousel aria-label="Vertical itinerary" height={128} orientation="vertical" keyboard draggable loop={false} indicatorType="line" indicatorPosition="right">
        <MpCarousel.Item>Departure</MpCarousel.Item>
        <MpCarousel.Item>Arrival</MpCarousel.Item>
        <MpCarousel.Item>Return</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
