import { useState } from "react";
import type { CarouselIndicatorType, CarouselIndicatorPosition } from "@maple-design/ui-react/carousel";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselIndicatorModes() {
  const [type, setType] = useState<CarouselIndicatorType>("dot");
  const [position, setPosition] = useState<CarouselIndicatorPosition>("bottom");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <div>
          <span>指示器样式</span>{" "}
          <MpRadio.Group aria-label="指示器样式" value={type} onChange={value => setType(value as CarouselIndicatorType)}>
            <MpRadio value="dot">圆点</MpRadio>
            <MpRadio value="line">短线</MpRadio>
            <MpRadio value="slider">滑块</MpRadio>
          </MpRadio.Group>
        </div>{" "}
        <div>
          <span>指示器位置</span>{" "}
          <MpRadio.Group aria-label="指示器位置" value={position} onChange={value => setPosition(value as CarouselIndicatorPosition)}>
            <MpRadio value="bottom">底部</MpRadio>
            <MpRadio value="top">顶部</MpRadio>
            <MpRadio value="left">左侧</MpRadio>
            <MpRadio value="right">右侧</MpRadio>
            <MpRadio value="outer">外部</MpRadio>
          </MpRadio.Group>
        </div>
        <MpCarousel aria-label="指示器布局" height={128} indicatorType={type} indicatorPosition={position} showArrow="never">
          <MpCarousel.Item>启程</MpCarousel.Item>
          <MpCarousel.Item>到达</MpCarousel.Item>
          <MpCarousel.Item>返程</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
