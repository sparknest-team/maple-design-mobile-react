import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const cards = [
  { name: "Departure", size: 96 },
  { name: "Arrival", size: 135 },
  { name: "Return", size: 174 },
];

export default function AutoSizedCarousel() {
  const [vertical, setVertical] = useState(false);
  const [larger, setLarger] = useState(false);

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Auto-sized slides">
        <MpCheckbox checked={vertical} onChange={value => setVertical(value === true)} editMode="direct">Vertical carousel</MpCheckbox>{" "}
        <MpCheckbox checked={larger} onChange={value => setLarger(value === true)} editMode="direct">Larger cards</MpCheckbox>
        <MpCarousel aria-label="Variable-size itinerary" orientation={vertical ? "vertical" : "horizontal"} height={220}
          slidesPerView="auto" spaceBetween={12} centeredSlides loop={false} keyboard draggable style={{ maxWidth: 360 }}
          previousButtonAriaLabel="Previous stop" nextButtonAriaLabel="Next stop">
          {cards.map(({ name, size }) => {
            const dimension = size + (larger ? 32 : 0);
            return <MpCarousel.Item key={name} style={vertical ? { height: dimension } : { width: dimension }}>
              <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText",
                border: "1px solid currentColor", boxSizing: "border-box" }}>{name} {dimension}px</div>
            </MpCarousel.Item>;
          })}
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
