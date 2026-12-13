const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function PageIndicators() {
  return (
    <MpCarousel aria-label="Photo carousel"
      renderIndicator={({ length, slideNumber, to }) => (
      <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 4 }}>
        {Array.from({ length }, (_, index) => {
          const page = index + 1;
          return (
            <MpButton key={page} size="xs" shape="circle"
              variant={page === slideNumber ? "default" : "tonal"} status={page === slideNumber ? "primary" : "default"}
              aria-label={`Go to page ${page} page`} onClick={() => to(page)}>
              {page}
            </MpButton>
          );
        })}
      </div>
    )} style={{ height: 160 }}>
      {photos.map(src => (
        <MpCarousel.Item key={src}>
          <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        </MpCarousel.Item>
      ))}
    </MpCarousel>
  );
}
