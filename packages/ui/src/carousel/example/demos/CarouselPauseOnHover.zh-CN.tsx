import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselPauseOnHover() {
  const [playing, setPlaying] = useState(false);
  const [pause, setPause] = useState(true);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">开始播放</MpCheckbox>{" "}
        <MpCheckbox checked={pause} onChange={value => setPause(value === true)} editMode="direct">悬停暂停</MpCheckbox>
        <MpCarousel aria-label="悬停暂停的轮播" height={128} autoPlay={playing ? { interval: 1500, hoverToPause: pause } : false} keyboard>
          <MpCarousel.Item>启程</MpCarousel.Item>
          <MpCarousel.Item>到达</MpCarousel.Item>
          <MpCarousel.Item>返程</MpCarousel.Item>
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
