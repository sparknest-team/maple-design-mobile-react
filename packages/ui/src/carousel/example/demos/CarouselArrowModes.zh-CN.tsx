import { useState } from "react";
import type { CarouselArrowType } from "@maple-design/ui-react/carousel";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselArrowModes() {
  const [arrows, setArrows] = useState<CarouselArrowType>("always");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <div>
          <span>箭头显示</span>{" "}
          <MpRadio.Group aria-label="箭头显示" value={arrows} onChange={value => setArrows(value as CarouselArrowType)}>
            <MpRadio value="always">始终</MpRadio>
            <MpRadio value="hover">悬停或聚焦</MpRadio>
            <MpRadio value="never">隐藏</MpRadio>
          </MpRadio.Group>
        </div>
        <MpCarousel aria-label="可切换箭头的轮播" height={128} showArrow={arrows} keyboard>
          <MpCarousel.Item>启程</MpCarousel.Item>
          <MpCarousel.Item>到达</MpCarousel.Item>
          <MpCarousel.Item>返程</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
