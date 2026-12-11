import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselInteractiveSlide() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCarousel aria-label="Carousel with interactive slides" height={128} keyboard draggable loop={false}>
        <MpCarousel.Item>
          <label style={{ display: "inline-grid", gap: 4, padding: 12 }}>
            Booking note
            <MpInput editMode="direct" defaultValue="Window seat" />
          </label>
        </MpCarousel.Item>
        <MpCarousel.Item>Review itinerary</MpCarousel.Item>
        <MpCarousel.Item>Ready to depart</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
