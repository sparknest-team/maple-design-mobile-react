const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function VerticalImages() {
  return (
    <MpCarousel aria-label="Photo carousel" style={{ height: 160 }} orientation="vertical">
      {photos.map(src => (
        <MpCarousel.Item key={src}>
          <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        </MpCarousel.Item>
      ))}
    </MpCarousel>
  );
}
