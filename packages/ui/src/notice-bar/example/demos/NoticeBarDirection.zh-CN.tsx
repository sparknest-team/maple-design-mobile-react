import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function DirectionalNotice() {
  const [rtl, setRtl] = useState(false);
  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> RTL</label>
    <div dir={rtl ? "rtl" : "ltr"}>
      <MpNoticeBar aria-label="服务更新" type="info" mode="closeable" scrollable
        text="自提柜每天开放至晚上十点。" />
    </div>
  </MpLocaleProvider>;
}
