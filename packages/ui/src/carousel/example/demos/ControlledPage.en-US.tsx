import { useState } from "react";

export default function ControlledPage() {
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);
  const [accept, setAccept] = useState(true);

  function update(page: number) {
    setProposal(page);
    if (accept) setCurrent(page);
  }

  return (
    <>
      <MpCheckbox checked={accept} onChange={value => setAccept(value === true)} editMode="direct">Accept changes</MpCheckbox>
      <p>Current: {current} · Proposal: {proposal}</p>
      <MpCarousel aria-label="Controlled slide" value={current} onValueChange={update} draggable keyboard style={{ height: 180 }}>
        {[1, 2, 3, 4].map(page => (
          <MpCarousel.Item key={page}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dbeafe", color: "#1e3a8a" }}>
              Slide {page}
            </div>
          </MpCarousel.Item>
        ))}
      </MpCarousel>
    </>
  );
}
