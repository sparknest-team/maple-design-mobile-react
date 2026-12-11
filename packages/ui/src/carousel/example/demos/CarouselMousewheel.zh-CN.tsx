import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselMousewheel() {
  const [wheel, setWheel] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <MpCheckbox checked={wheel} onChange={value => setWheel(value === true)} editMode="direct">允许滚轮翻页</MpCheckbox>
        <MpCarousel aria-label="滚轮翻页行程" height={128} mousewheel={wheel} loop={false} keyboard>
          <MpCarousel.Item>启程</MpCarousel.Item>
          <MpCarousel.Item>到达</MpCarousel.Item>
          <MpCarousel.Item>返程</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
