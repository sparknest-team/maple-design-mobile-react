import { useState } from "react";

export default function StatisticAnimation() {
  const [started, setStarted] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [origin, setOrigin] = useState(0);
  const [duration, setDuration] = useState(800);
  return (
    <>
      <MpSpace align="flex-end" size="lg">
        <MpStatistic
          title="增长率"
          value={50.52}
          precision={2}
          valueFrom={0}
          start={started}
          suffix="%"
          animation
          prefix={<>▲</>}
        />
        <MpButton status="primary" onClick={() => setStarted(true)}>
          开始
        </MpButton>
      </MpSpace>
      <MpSpace direction="column" style={{ marginTop: "16px" }}>
        <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>动态开关与配置</h4>
        <MpStatistic
          title="动态目标"
          value={100}
          animation={enabled}
          valueFrom={origin}
          animationDuration={duration}
        />
        <MpSpace wrap>
          <MpButton onClick={() => setEnabled(!enabled)}>
            {enabled ? "关闭动画" : "启用动画"}
          </MpButton>
          <MpButton onClick={() => setOrigin(origin === 0 ? 20 : 0)}>
            切换起点
          </MpButton>
          <MpButton onClick={() => setDuration(duration === 800 ? 1600 : 800)}>
            切换时长
          </MpButton>
        </MpSpace>
        <p>
          起点：{origin}；时长：{duration}ms
        </p>
      </MpSpace>
    </>
  );
}
