import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CarouselKeyboard() {
  const [rtl, setRtl] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <MpCheckbox checked={rtl} onChange={value => setRtl(value === true)} editMode="direct">从右到左</MpCheckbox>
        <div dir={rtl ? "rtl" : "ltr"}>
          <MpCarousel aria-label="键盘行程" height={128} keyboard loop={false}>
            <MpCarousel.Item>启程</MpCarousel.Item>
            <MpCarousel.Item>到达</MpCarousel.Item>
            <MpCarousel.Item>返程</MpCarousel.Item>
          </MpCarousel>
        </div>
      </section>
    </MpLocaleProvider>
  );
}
