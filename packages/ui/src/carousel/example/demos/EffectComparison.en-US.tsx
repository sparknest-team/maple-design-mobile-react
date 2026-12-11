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

const scenes = [
  { effect: "fade", heading: "Fade Effect" },
  { effect: "card", heading: "Card Effect" },
  { effect: "slide", heading: "Slide Effect (Default)" },
] as const;

export default function EffectComparison() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      {scenes.map(({ effect, heading }) => (
        <section key={effect} data-comparison-scene={`effect-${effect}`} style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>{heading}</h4>
          <MpCarousel aria-label={heading} effect={effect} height={160}>{slides}</MpCarousel>
        </section>
      ))}
    </div>
  );
}
