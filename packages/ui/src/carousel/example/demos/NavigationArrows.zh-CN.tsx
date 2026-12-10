const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

const slides = photos.map(src => (
  <MpCarousel.Item key={src}>
    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
  </MpCarousel.Item>
));

export default function NavigationArrows() {
  return (
    <>
      <MpCarousel aria-label="始终显示" showArrow="always" style={{ height: 160 }}>
        {slides}
      </MpCarousel>
      <MpCarousel aria-label="悬停显示" showArrow="hover" style={{ height: 160, marginTop: 12 }}>
        {slides}
      </MpCarousel>
    </>
  );
}
