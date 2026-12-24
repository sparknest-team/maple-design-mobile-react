const photos = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
  "https://maple.show/vue/cat3.jpg",
];

export default function HoverPause() {
  return (
    <MpCarousel aria-label="照片轮播" autoPlay={{ interval: 2000, hoverToPause: true }} style={{ height: 160 }}>
      {photos.map(src => (
        <MpCarousel.Item key={src}>
          <MpImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
        </MpCarousel.Item>
      ))}
    </MpCarousel>
  );
}
