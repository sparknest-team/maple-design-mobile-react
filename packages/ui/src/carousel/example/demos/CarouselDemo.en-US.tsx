import { enUS } from "@maple-design/ui-react/locale";

export default function TripPreview() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCarousel aria-label="Trip preview" keyboard loop={false} height={160}
        previousButtonAriaLabel="Previous stop" nextButtonAriaLabel="Next stop">
        <MpCarousel.Item>Departure</MpCarousel.Item>
        <MpCarousel.Item>Arrival</MpCarousel.Item>
        <MpCarousel.Item>Return</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
