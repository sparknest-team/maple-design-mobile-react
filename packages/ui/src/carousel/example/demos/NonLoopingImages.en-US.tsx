const photos = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
  "https://maple.show/vue/cat3.jpg",
];

export default function NonLoopingImages() {
  return (
    <MpCarousel aria-label="Photo carousel" style={{ height: 160 }} loop={false}>
      {photos.map(src => (
        <MpCarousel.Item key={src}>
          <MpImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
        </MpCarousel.Item>
      ))}
    </MpCarousel>
  );
}
