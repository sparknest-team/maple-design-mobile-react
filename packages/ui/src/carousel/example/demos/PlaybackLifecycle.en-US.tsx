import { Activity, useState } from "react";

export default function PlaybackLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [changes, setChanges] = useState(0);

  return (
    <div>
      <MpSpace wrap>
        <MpButton onClick={() => setPlaying(value => !value)}>Autoplay</MpButton>
        <MpButton onClick={() => setActive(value => !value)}>Deactivate and reactivate</MpButton>
        <MpButton onClick={() => setMounted(value => !value)}>Unmount and mount</MpButton>
      </MpSpace>
      <p>Current: {current}; Changes: {changes}. Suspend during autoplay or loop settlement, then activate. Old work must not replay.</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <MpCarousel
            value={current}
            height={180}
            autoPlay={playing ? { interval: 1000 } : false}
            moveSpeed={600}
            keyboard
            mousewheel
            onChange={next => {
              setCurrent(next);
              setChanges(count => count + 1);
            }}
          >
            {[1, 2, 3].map(page => (
              <MpCarousel.Item key={page}>Slide {page}</MpCarousel.Item>
            ))}
          </MpCarousel>
        </Activity>
      )}
    </div>
  );
}
