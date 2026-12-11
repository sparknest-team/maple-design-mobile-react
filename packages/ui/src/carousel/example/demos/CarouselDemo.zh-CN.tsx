import { zhCN } from "@maple-design/ui-react/locale";

export default function TripPreview() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCarousel aria-label="行程预览" keyboard loop={false} height={160}
        previousButtonAriaLabel="上一站" nextButtonAriaLabel="下一站">
        <MpCarousel.Item>出发</MpCarousel.Item>
        <MpCarousel.Item>到站</MpCarousel.Item>
        <MpCarousel.Item>返程</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
