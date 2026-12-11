import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CoastalStops() {
  const stops = ["河口", "港湾", "灯塔", "海滩"];
  const [playing, setPlaying] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div>
        <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">自动预览站点</MpCheckbox>
        <MpCarousel autoPlay={playing && {interval:3000}} aria-label="海岸站点" slidesPerView={2} spaceBetween="calc(4% + 8px)" keyboard height={120}>
          {stops.map(stop => <MpCarousel.Item key={stop}>
            <div style={{ padding: 16, height: "100%", background: "Canvas", color: "CanvasText", border: "1px solid currentColor", boxSizing: "border-box" }}>{stop}</div>
          </MpCarousel.Item>)}
        </MpCarousel>
      </div>
    </MpLocaleProvider>
  );
}
