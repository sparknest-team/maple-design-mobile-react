import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselInteractiveSlide() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCarousel aria-label="含交互内容的轮播" height={128} keyboard draggable loop={false}>
        <MpCarousel.Item>
          <label style={{ display: "inline-grid", gap: 4, padding: 12 }}>
            预订备注
            <MpInput editMode="direct" defaultValue="靠窗座位" />
          </label>
        </MpCarousel.Item>
        <MpCarousel.Item>核对行程</MpCarousel.Item>
        <MpCarousel.Item>准备出发</MpCarousel.Item>
      </MpCarousel>
    </MpLocaleProvider>
  );
}
