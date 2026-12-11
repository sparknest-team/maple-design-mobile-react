import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const stops = ["Departure", "Arrival", "Return"];

export default function ControlledCarousel() {
  const [accept, setAccept] = useState(true);
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);

  function propose(next: number) {
    setProposal(next);
    if (accept) setCurrent(next);
  }

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Controlled navigation">
        <MpCheckbox checked={accept} onChange={value => setAccept(value === true)} editMode="direct">Accept navigation requests</MpCheckbox>
        <p role="status">Current {current} · Requested {proposal}</p>
        <MpCarousel aria-label="Controlled itinerary" value={current} onValueChange={propose} keyboard draggable loop={false} height={140}
          previousButtonAriaLabel="Previous stop" nextButtonAriaLabel="Next stop">
          {stops.map(stop => <MpCarousel.Item key={stop}>
            <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText" }}>{stop}</div>
          </MpCarousel.Item>)}
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
