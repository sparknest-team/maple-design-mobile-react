import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselVertical() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCarousel aria-label="垂直行程" height={128} orientation="vertical" keyboard draggable loop={false} indicatorType="line" indicatorPosition="right">
        <MpCarousel.Item>启程</MpCarousel.Item>
        <MpCarousel.Item>到达</MpCarousel.Item>
        <MpCarousel.Item>返程</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
