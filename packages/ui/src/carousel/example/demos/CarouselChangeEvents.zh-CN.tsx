import { useRef, useState } from "react";
import type { CarouselInstance } from "@maple-design/ui-react/carousel";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselChangeEvents() {
  const carouselRef = useRef<CarouselInstance>(null);
  const [change, setChange] = useState<{ next: number; previous: number; manual: boolean }>();
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <MpButton onClick={() => carouselRef.current?.to(1, { event: false })}>静默回到首页</MpButton>
        <MpCarousel aria-label="事件记录轮播" height={128} ref={carouselRef} keyboard onChange={(next, previous, manual) => setChange({ next, previous, manual })}>
          <MpCarousel.Item>启程</MpCarousel.Item>
          <MpCarousel.Item>到达</MpCarousel.Item>
          <MpCarousel.Item>返程</MpCarousel.Item>
        </MpCarousel>
        <output aria-live="polite">{change ? `${change.previous} → ${change.next} (${change.manual ? "手动" : "自动"})` : "暂无切页"}</output>
      </section>
    </MpLocaleProvider>
  );
}
