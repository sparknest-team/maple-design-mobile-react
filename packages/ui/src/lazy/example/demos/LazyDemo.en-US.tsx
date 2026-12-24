const images = [0, 1, 2, 3, 4];

export default function LazyDemo() {
  return (
    <div>
      {images.map((item) => (
        <MpLazy
          key={item}
          src="https://maple.show/vue/cat.jpg"
          target="background-image"
        >
          {(ref) => (
            <div
              ref={ref}
              role="img"
              aria-label="Cat"
              style={{
                width: "100%",
                height: 200,
                backgroundSize: "cover",
                backgroundPosition: "center",
                pointerEvents: "none",
              }}
            />
          )}
        </MpLazy>
      ))}
    </div>
  );
}
