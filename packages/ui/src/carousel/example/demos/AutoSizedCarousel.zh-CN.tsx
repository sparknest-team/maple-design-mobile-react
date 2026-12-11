import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const cards = [
  { name: "出发", size: 96 },
  { name: "到站", size: 135 },
  { name: "返程", size: 174 },
];

export default function AutoSizedCarousel() {
  const [vertical, setVertical] = useState(false);
  const [larger, setLarger] = useState(false);

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="滑块自动尺寸">
        <MpCheckbox checked={vertical} onChange={value => setVertical(value === true)} editMode="direct">纵向轮播</MpCheckbox>{" "}
        <MpCheckbox checked={larger} onChange={value => setLarger(value === true)} editMode="direct">增大卡片</MpCheckbox>
        <MpCarousel aria-label="可变尺寸行程" orientation={vertical ? "vertical" : "horizontal"} height={220}
          slidesPerView="auto" spaceBetween={12} centeredSlides loop={false} keyboard draggable style={{ maxWidth: 360 }}
          previousButtonAriaLabel="上一站" nextButtonAriaLabel="下一站">
          {cards.map(({ name, size }) => {
            const dimension = size + (larger ? 32 : 0);
            return <MpCarousel.Item key={name} style={vertical ? { height: dimension } : { width: dimension }}>
              <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText",
                border: "1px solid currentColor", boxSizing: "border-box" }}>{name} {dimension}px</div>
            </MpCarousel.Item>;
          })}
        </MpCarousel>
      </section>
    </MpLocaleProvider>
  );
}
