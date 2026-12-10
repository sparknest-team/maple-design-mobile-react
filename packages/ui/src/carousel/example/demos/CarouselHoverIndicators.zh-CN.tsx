import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselHoverIndicators() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCarousel aria-label="悬停切页" height={128} trigger="hover" showArrow="never" indicatorType="line" keyboard>
        <MpCarousel.Item>启程</MpCarousel.Item>
        <MpCarousel.Item>到达</MpCarousel.Item>
        <MpCarousel.Item>返程</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
