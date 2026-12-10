import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselBoundaries() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCarousel aria-label="单程行程" height={128} loop={false} keyboard defaultValue={2} draggable>
        <MpCarousel.Item>启程</MpCarousel.Item>
        <MpCarousel.Item>到达</MpCarousel.Item>
        <MpCarousel.Item>返程</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
