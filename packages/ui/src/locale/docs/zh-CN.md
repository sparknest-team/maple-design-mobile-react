# Locale

推荐从 `@maple-design/ui-react/locale/<lang>` 单语种子路径（或 `@maple-design/ui-react/locale`）按需导入语言包。`LocaleProvider` 的 `locale` 选择语言，`messages` 将语言标识映射到语言包；单组件按需加载不会打入未使用的语种。

```tsx
import zhCN from "@maple-design/ui-react/locale/zh-CN";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpTag checkable value={enabled} onChange={setEnabled} status="info">通知</MpTag>
      <MpAlert variant={enabled ? "default" : "text"} title="偏好设置" status={enabled ? "success" : "info"} closable>
        {enabled ? "已开启通知。" : "已关闭通知。"}
      </MpAlert>
    </MpLocaleProvider>
  );
}
```
