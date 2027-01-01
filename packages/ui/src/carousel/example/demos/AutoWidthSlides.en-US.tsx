import { useState } from "react";

export default function AutoWidthSlides() {
  const [current, setCurrent] = useState(0);
  const [changes, setChanges] = useState(0);
  const [wider, setWider] = useState(false);
  const [compact, setCompact] = useState(false);
  const [extra, setExtra] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [reversed, setReversed] = useState(false);
  const widths = empty ? [] : [140, 220, 180, 260, ...(extra ? [200] : [])];
  if (reversed) widths.reverse();

  return (
    <section>
      <MpSpace wrap>
        <MpCheckbox checked={wider} onChange={value => setWider(value === true)} editMode="direct">Wider cards</MpCheckbox>
        <MpCheckbox checked={compact} onChange={value => setCompact(value === true)} editMode="direct">300px viewport</MpCheckbox>
        <MpCheckbox checked={extra} onChange={value => setExtra(value === true)} editMode="direct">Extra card</MpCheckbox>
        <MpCheckbox checked={empty} onChange={value => setEmpty(value === true)} editMode="direct">Empty</MpCheckbox>
        <MpCheckbox checked={reversed} onChange={value => setReversed(value === true)} editMode="direct">Reverse cards</MpCheckbox>
      </MpSpace>
      <p role="status">Current: {current} · Changes: {changes}</p>
      <MpCarousel
        value={current}
        onChange={next => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
        height={180}
        style={{ width: compact ? 300 : "100%" }}
        slidesPerView="auto"
        spaceBetween={12}
        centeredSlides
        draggable
      >
        {widths.map(base => {
          const width = base + (wider ? 80 : 0);
          return (
            <MpCarousel.Item key={width} style={{ width }}>
              <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#e0e7ff", color: "#312e81" }}>
                {width}px
              </div>
            </MpCarousel.Item>
          );
        })}
      </MpCarousel>
    </section>
  );
}
