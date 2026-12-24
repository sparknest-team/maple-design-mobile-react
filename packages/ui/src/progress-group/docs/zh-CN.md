# 分组进度条

```tsx
import { useState } from "react";

export default function StorageUsage() {
  const [circle, setCircle] = useState(false);
  const [includeBackup, setIncludeBackup] = useState(false);
  const items = [
    { label: "文档", value: 40, color: "#387ca6" },
    { label: "照片", value: 35, color: "#3f9671" },
    ...(includeBackup ? [{label: "备份", value: 45, color: "#ad7545"}] : []),
  ];
  return <section>
    <MpSpace wrap>
      <MpCheckbox checked={circle} onValueChange={next => setCircle(next === true)}>环形视图</MpCheckbox>
      <MpCheckbox checked={includeBackup} onValueChange={next => setIncludeBackup(next === true)}>计入备份</MpCheckbox>
    </MpSpace>
    <MpProgressGroup aria-label="存储用量" items={items} mode={circle ? "circle" : "line"} showText
      renderTooltip={({item}) => item.label + " · " + item.percent + "% 申请，" + item.displayPercent + "% 显示"}/>
  </section>;
}
```

[API 参考](api.zh-CN.md)
