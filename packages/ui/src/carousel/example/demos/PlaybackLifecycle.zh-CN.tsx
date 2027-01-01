import { Activity, useState } from "react";

export default function PlaybackLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [changes, setChanges] = useState(0);

  return (
    <div>
      <MpSpace wrap>
        <MpButton onClick={() => setPlaying(value => !value)}>自动播放</MpButton>
        <MpButton onClick={() => setActive(value => !value)}>停用与激活</MpButton>
        <MpButton onClick={() => setMounted(value => !value)}>卸载与挂载</MpButton>
      </MpSpace>
      <p>当前：{current}；通知：{changes}。在自动播放或循环收尾期间停用再重新激活，旧任务不会重放。</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <MpCarousel
            value={current}
            height={180}
            autoPlay={playing ? { interval: 1000 } : false}
            moveSpeed={600}
            keyboard
            mousewheel
            onChange={next => {
              setCurrent(next);
              setChanges(count => count + 1);
            }}
          >
            {[1, 2, 3].map(page => (
              <MpCarousel.Item key={page}>幻灯片 {page}</MpCarousel.Item>
            ))}
          </MpCarousel>
        </Activity>
      )}
    </div>
  );
}
