import { useEffect, useRef, useState } from "react";

const stops = ["河口", "港湾", "灯塔"];

export default function CarouselDragLayout() {
  const [visible, setVisible] = useState(1);
  const [page, setPage] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function resizeDuringDrag() {
    if (visible !== 1) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(2), 500);
  }

  return (
    <section>
      <MpButton onClick={() => {
        clearTimeout(timer.current);
        setVisible(1);
        setPage(1);
      }}>重置轮播</MpButton>
      <p role="status">当前页 {page} · 每屏张数 {visible}</p>
      <MpCarousel aria-label="路线预览" draggable value={page} onValueChange={setPage} height={110}
        slidesPerView={visible} showArrow="never" indicator={false} onPointerDownCapture={resizeDuringDrag}>
        {stops.map(stop => (
          <MpCarousel.Item key={stop} style={{ display: "grid", placeItems: "center", padding: 12, userSelect: "none" }}>
            {stop}
          </MpCarousel.Item>
        ))}
      </MpCarousel>
    </section>
  );
}
