import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function DeliveryNotice() {
  const [paused, setPaused] = useState(false);
  const [closed, setClosed] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpNoticeBar aria-label="配送公告" text="受天气影响，今日配送预计延迟一小时。" scrollable paused={paused}
        mode="closeable" onClose={() => setClosed(true)} />
      {!closed && <button type="button" onClick={() => setPaused(!paused)}>
        {paused ? "继续滚动" : "暂停滚动"}
      </button>}
    </MpLocaleProvider>
  );
}
