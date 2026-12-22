import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function DispatchNotice() {
  const [version, setVersion] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <MpNoticeBar key={version} text="新的取件点已开放。" status="success"
      closable onClose={() => setDismissed(true)} />
    {dismissed && <MpButton size="sm" ref={node => { node?.focus(); }} onClick={() => {
      setVersion(current => current + 1);
      setDismissed(false);
    }}>重新显示公告</MpButton>}
  </MpLocaleProvider>;
}
