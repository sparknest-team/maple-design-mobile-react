import { useState } from "react";
import type { CarouselEffect } from "@maple-design/ui-react/carousel";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselEffects() {
  const [effect, setEffect] = useState<CarouselEffect>("slide");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <div>
          <span>切换效果</span>{" "}
          <MpRadio.Group aria-label="切换效果" value={effect} onChange={value => setEffect(value as CarouselEffect)}>
            <MpRadio value="slide">滑动</MpRadio>
            <MpRadio value="fade">淡入淡出</MpRadio>
            <MpRadio value="card">卡片</MpRadio>
          </MpRadio.Group>
        </div>
        <MpCarousel aria-label="轮播过渡效果" height={128} effect={effect} moveSpeed={320} transitionTimingFunction="ease-in-out" keyboard>
          <MpCarousel.Item>启程</MpCarousel.Item>
          <MpCarousel.Item>到达</MpCarousel.Item>
          <MpCarousel.Item>返程</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
