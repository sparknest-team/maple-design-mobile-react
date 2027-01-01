import { useState } from "react";

export default function EditableSlides() {
  const [current, setCurrent] = useState(0);
  const [changes, setChanges] = useState(0);

  return (
    <>
      <p>Drag the background; inputs retain normal editing.</p>
      <p role="status">Current: {current} · Changes: {changes}</p>
      <MpCarousel
        value={current}
        height={180}
        draggable
        touchable
        keyboard
        onChange={next => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
      >
        {[1, 2, 3].map(page => (
          <MpCarousel.Item key={page}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dcfce7", color: "#14532d" }}>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                Slide {page}
                <MpInput aria-label={`Slide ${page}`} placeholder="Type here" editMode="direct" style={{ maxWidth: 150 }} />
              </label>
            </div>
          </MpCarousel.Item>
        ))}
      </MpCarousel>
    </>
  );
}
