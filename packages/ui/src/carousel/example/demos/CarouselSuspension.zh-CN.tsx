import { Activity, useRef, useState } from "react";
import type { CarouselInstance } from "@maple-design/ui-react/carousel";

const slides = ["入口", "展厅", "庭院"];

export default function CarouselSuspension() {
  const carousel = useRef<CarouselInstance>(null);
  const saved = useRef<CarouselInstance | null>(null);
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(slides.length);

  return (
    <div>
      <MpButton disabled={!visible} onClick={() => {
        saved.current = carousel.current;
        setVisible(false);
      }}>暂停轮播</MpButton>
      <MpButton disabled={visible} onClick={() => setVisible(true)}>恢复轮播</MpButton>
      <MpButton disabled={count < 3} onClick={() => setCount(2)}>删去最后一页</MpButton>
      <MpButton onClick={() => saved.current?.to(3)}>前往第 3 页</MpButton>
      <Activity mode={visible ? "visible" : "hidden"}>
        <MpCarousel ref={carousel} aria-label="展馆路线" height={128} loop={false} keyboard mousewheel draggable>
          {slides.slice(0, count).map(title => <MpCarousel.Item key={title}>
            <div style={{display: "grid", placeItems: "center", height: "100%"}}>{title}</div>
          </MpCarousel.Item>)}
        </MpCarousel>
      </Activity>
    </div>
  );
}
