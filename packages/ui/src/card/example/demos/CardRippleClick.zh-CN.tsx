import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CardRippleClick() {
  const [views, setViews] = useState(0);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div>
        <MpCard ripple hoverable role="button" tabIndex={0} aria-label="记录一次查看"
          title="查看运输状态"
          onClick={() => setViews(total => total + 1)}
          onKeyDown={event => {
            if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              event.currentTarget.click();
            }
          }}>
          点击卡片或用键盘激活。
        </MpCard>
        <output aria-live="polite">查看次数 {views}</output>
      </div>
    </MpLocaleProvider>
  );
}
