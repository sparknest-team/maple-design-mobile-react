import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselAutoPlay() {
  const [playing, setPlaying] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">自动播放</MpCheckbox>
        <MpCarousel aria-label="定时播放行程" height={128} autoPlay={playing ? 1400 : false} loop={false} keyboard>
          <MpCarousel.Item>启程</MpCarousel.Item>
          <MpCarousel.Item>到达</MpCarousel.Item>
          <MpCarousel.Item>返程</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
