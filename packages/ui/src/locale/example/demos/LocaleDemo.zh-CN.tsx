import { zhCN } from "@maple-design/ui-react/locale";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpSpace direction="column" size={12}>
        <MpTag checkable value={enabled} onChange={setEnabled} status="info">
          通知
        </MpTag>
        <MpAlert variant={enabled ? "default" : "text"} title="偏好设置" status={enabled ? "success" : "info"} closable>
          {enabled ? "已开启通知。" : "已关闭通知。"}
        </MpAlert>
      </MpSpace>
    </MpLocaleProvider>
  );
}
