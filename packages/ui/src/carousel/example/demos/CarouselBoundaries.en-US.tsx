import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselBoundaries() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCarousel aria-label="One-way itinerary" height={128} loop={false} keyboard defaultValue={2} draggable>
        <MpCarousel.Item>Departure</MpCarousel.Item>
        <MpCarousel.Item>Arrival</MpCarousel.Item>
        <MpCarousel.Item>Return</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
