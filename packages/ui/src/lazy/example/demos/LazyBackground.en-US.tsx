export default function LazyBackground() {
  return (
    <MpLazy src="https://maple.show/vue/cat.jpg" target="background-image">
      {(ref) => (
        <div
          ref={ref}
          role="img"
          aria-label="Cat"
          style={{
            width: "100%",
            height: 200,
            backgroundSize: "cover",
            pointerEvents: "none",
          }}
        />
      )}
    </MpLazy>
  );
}
