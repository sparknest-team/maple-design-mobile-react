import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function DirectionalNotice() {
  const [rtl, setRtl] = useState(false);
  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</MpCheckbox>
    <div dir={rtl ? "rtl" : "ltr"}>
      <MpNoticeBar aria-label="服务更新" status="info" closable scrollable
        text="自提柜每天开放至晚上十点。" />
    </div>
  </MpLocaleProvider>;
}
