import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselCentered() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCarousel aria-label="居中卡片" height={128} slidesPerView={2} spaceBetween={12} centeredSlides keyboard loop={false} defaultValue={2} draggable>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>河口</div></MpCarousel.Item>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>港湾</div></MpCarousel.Item>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>灯塔</div></MpCarousel.Item>
        <MpCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>沙滩</div></MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
