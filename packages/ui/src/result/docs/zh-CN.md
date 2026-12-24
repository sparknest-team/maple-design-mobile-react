# Result

通过状态图形、标题和补充内容说明操作结果。自定义图标的渲染函数可以读取换算后的尺寸。

```tsx
import { useState } from "react";
import { resultStatuses, type ResultStatus } from "@maple-design/ui-react/result";

const titles: Record<ResultStatus, string> = {
  "info": "信息",
  "success": "已保存",
  "warning": "警告",
  "danger": "失败",
  "question": "请确认",
  "empty": "暂无结果",
  "403": "无权访问",
  "404": "页面不存在",
  "500": "服务器错误"
};

export default function ResultPreview() {
  const [status, setStatus] = useState<ResultStatus>("success");
  return (
    <section>
      <MpSelect aria-label="结果状态" value={status} onValueChange={value => setStatus(value as ResultStatus)}>
        {resultStatuses.map(value => <MpOption value={value} key={value}>{titles[value]}</MpOption>)}
      </MpSelect>
      <MpResult
        status={status}
        title={titles[status]}
        imageSize={88}
        extra={<MpButton htmlType="button" onClick={() => setStatus("success")}>显示保存成功</MpButton>}
      />
    </section>
  );
}
```

[API 参考](api.zh-CN.md)
