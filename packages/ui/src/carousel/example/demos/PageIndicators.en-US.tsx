const photos = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
  "https://maple.show/vue/cat3.jpg",
];

export default function PageIndicators() {
  return (
    <MpCarousel
      aria-label="Photo carousel"
      style={{ height: 160 }}
      renderIndicator={({ length, index: activeIndex, to }) => (
        <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 4 }}>
          {Array.from({ length }, (_, index) => {
            const page = index + 1;
            return (
              <MpButton
                key={page}
                size="xs"
                shape="circle"
                variant={index === activeIndex ? "default" : "tonal"}
                status={index === activeIndex ? "primary" : "default"}
                aria-label={`Go to page ${page}`}
                onClick={() => to(index)}
              >
                {page}
              </MpButton>
            );
          })}
        </div>
      )}
    >
      {photos.map(src => (
        <MpCarousel.Item key={src}>
          <MpImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
        </MpCarousel.Item>
      ))}
    </MpCarousel>
  );
}
