import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CoastalStops() {
  const stops = ["Estuary", "Harbor", "Lighthouse", "Beach"];
  const [playing, setPlaying] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">Automatically preview stops</MpCheckbox>
        <MpCarousel autoPlay={playing && {interval:3000}} aria-label="Coastal stops" slidesPerView={2} spaceBetween="calc(4% + 8px)" keyboard height={120}>
          {stops.map(stop => <MpCarousel.Item key={stop}>
            <div style={{ padding: 16, height: "100%", background: "Canvas", color: "CanvasText", border: "1px solid currentColor", boxSizing: "border-box" }}>{stop}</div>
          </MpCarousel.Item>)}
        </MpCarousel>
      </div>
    </MpLocaleProvider>
  );
}
