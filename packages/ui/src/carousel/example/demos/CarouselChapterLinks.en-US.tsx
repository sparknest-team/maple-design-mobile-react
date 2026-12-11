import { enUS } from "@maple-design/ui-react/locale";

const chapters = ["Departure", "Arrival", "Return"];

export default function CarouselChapterLinks() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCarousel aria-label="Chapter preview" showArrow="never" indicatorPosition="outer" height={150} keyboard
        renderIndicator={({ slideNumber, length, to }) => (
          <nav aria-label="Choose a chapter" style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            {chapters.slice(0, length).map((chapter, index) => (
              <MpButton key={chapter} aria-current={slideNumber === index + 1 ? "step" : undefined}
                onClick={() => to(index + 1)}>
                {chapter}
              </MpButton>
            ))}
          </nav>
        )}>
        {chapters.map(chapter => <MpCarousel.Item key={chapter}>
          <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText" }}>{chapter}</div>
        </MpCarousel.Item>)}
      </MpCarousel>
    </MpLocaleProvider>
  );
}
