import { Activity, useRef, useState } from "react";
import type { CarouselInstance } from "@maple-design/ui-react/carousel";

const slides = ["Entrance", "Gallery", "Courtyard"];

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
      }}>Suspend carousel</MpButton>
      <MpButton disabled={visible} onClick={() => setVisible(true)}>Resume carousel</MpButton>
      <MpButton disabled={count < 3} onClick={() => setCount(2)}>Remove final slide</MpButton>
      <MpButton onClick={() => saved.current?.to(3)}>Go to slide 3</MpButton>
      <Activity mode={visible ? "visible" : "hidden"}>
        <MpCarousel ref={carousel} aria-label="Museum route" height={128} loop={false} keyboard mousewheel draggable>
          {slides.slice(0, count).map(title => <MpCarousel.Item key={title}>
            <div style={{display: "grid", placeItems: "center", height: "100%"}}>{title}</div>
          </MpCarousel.Item>)}
        </MpCarousel>
      </Activity>
    </div>
  );
}
