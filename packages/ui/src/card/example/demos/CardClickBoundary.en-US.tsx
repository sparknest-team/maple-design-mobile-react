import { useState } from "react";
import { createPortal } from "react-dom";

export default function CardClickBoundary() {
  const [externalHost, setExternalHost] = useState<HTMLDivElement | null>(null);
  const [cardClicks, setCardClicks] = useState(0);
  const [outsideClicks, setOutsideClicks] = useState(0);

  return (
    <section>
      <MpCard title="Delivery details" headingLevel={3} onClick={() => setCardClicks(count => count + 1)}>
        <button type="button">Click inside the card</button>
        {externalHost && createPortal(
          <button type="button" onClick={() => setOutsideClicks(count => count + 1)}>
            Click outside the card
          </button>,
          externalHost,
        )}
      </MpCard>
      <div ref={setExternalHost} style={{ marginBlock: 12 }} />
      <output>Card clicks {cardClicks} · Outside clicks {outsideClicks}</output>
    </section>
  );
}
