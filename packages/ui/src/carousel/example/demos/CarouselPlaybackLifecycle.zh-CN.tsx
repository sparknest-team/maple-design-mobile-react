import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselPlaybackLifecycle() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(1);
  const [changes, setChanges] = useState(0);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">自动播放</MpCheckbox>
          <MpCheckbox checked={visible} onChange={value => setVisible(value === true)} editMode="direct">显示轮播</MpCheckbox>
          <MpCheckbox checked={mounted} onChange={value => setMounted(value === true)} editMode="direct">挂载轮播</MpCheckbox>
        </div>
        <output aria-live="polite">当前页 {current} · 切页次数 {changes}</output>
        <div hidden={!visible}>
          {mounted && (
            <MpCarousel aria-label="生命周期轮播" height={128} value={current} onValueChange={setCurrent} keyboard moveSpeed={600} autoPlay={playing ? { interval: 1200 } : false} onChange={() => setChanges(total => total + 1)}>
              <MpCarousel.Item>启程</MpCarousel.Item>
              <MpCarousel.Item>到达</MpCarousel.Item>
              <MpCarousel.Item>返程</MpCarousel.Item>
            </MpCarousel>
          )}
        </div>
      </section>
    </MpLocaleProvider>
  );
}
