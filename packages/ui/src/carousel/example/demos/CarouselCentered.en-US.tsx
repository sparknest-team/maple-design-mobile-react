import { enUS } from "@maple-design/ui-react/locale";

export default function CarouselCentered() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCarousel aria-label="Centered cards" height={128} slidesPerView={2} spaceBetween={12} centeredSlides keyboard loop={false} defaultValue={2} draggable>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Estuary</div></MpCarousel.Item>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Harbor</div></MpCarousel.Item>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Lighthouse</div></MpCarousel.Item>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Beach</div></MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
