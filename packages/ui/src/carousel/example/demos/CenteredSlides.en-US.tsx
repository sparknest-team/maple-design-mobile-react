export default function CenteredSlides() {
  return (
    <MpCarousel aria-label="Centered slides" style={{ height: 160 }} centeredSlides slidesPerView={1.5} spaceBetween={10}>
      {[1, 2, 3, 4, 5].map(slide => (
        <MpCarousel.Item key={slide}>
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#4a90d9",
              color: "#fff",
              fontSize: 24,
              fontWeight: "bold",
            }}
          >
            {slide}
          </div>
        </MpCarousel.Item>
      ))}
    </MpCarousel>
  );
}
