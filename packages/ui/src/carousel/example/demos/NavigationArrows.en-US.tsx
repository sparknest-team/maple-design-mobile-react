const photos = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
  "https://maple.show/vue/cat3.jpg",
];

const slides = photos.map(src => (
  <MpCarousel.Item key={src}>
    <MpImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
  </MpCarousel.Item>
));

export default function NavigationArrows() {
  return (
    <>
      <MpCarousel aria-label="Always visible" showArrow="always" style={{ height: 160 }}>
        {slides}
      </MpCarousel>
      <MpCarousel aria-label="Visible on hover" showArrow="hover" style={{ height: 160, marginTop: 12 }}>
        {slides}
      </MpCarousel>
    </>
  );
}
