import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const stops = ["出发", "到站", "返程"];

export default function ControlledCarousel() {
  const [accept, setAccept] = useState(true);
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);

  function propose(next: number) {
    setProposal(next);
    if (accept) setCurrent(next);
  }

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="受控切换">
        <MpCheckbox checked={accept} onChange={value => setAccept(value === true)} editMode="direct">接受切换请求</MpCheckbox>
        <p role="status">当前页 {current} · 请求页 {proposal}</p>
        <MpCarousel aria-label="受控行程" value={current} onValueChange={propose} keyboard draggable loop={false} height={140}
          previousButtonAriaLabel="上一站" nextButtonAriaLabel="下一站">
          {stops.map(stop => <MpCarousel.Item key={stop}>
            <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText" }}>{stop}</div>
          </MpCarousel.Item>)}
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
