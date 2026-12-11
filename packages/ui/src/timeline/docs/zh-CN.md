# 时间轴

```tsx
import { useState } from "react";

export default function DeliveryHistory() {
  const [reverse, setReverse] = useState(false);
  return <section>
    <label><input type="checkbox" checked={reverse} onChange={event => setReverse(event.target.checked)}/>最新事件优先</label>
    <MpTimeline aria-label="配送记录" reverse={reverse} pending="等待送达">
      <MpTimeline.Item label="09:00">订单已确认</MpTimeline.Item>
      <MpTimeline.Item label="11:30">包裹已发出</MpTimeline.Item>
    </MpTimeline>
  </section>;
}
```

查看[全部示例](examples.zh-CN.md)。

## 公开 API

- `orientation` 控制横向或纵向，`mode` 控制轴线位置。交替模式下可通过 `contentPlacement` 指定单项正文所在的物理侧。
- `reverse` 改变视觉顺序，阅读方向和节点数据可以独立管理。设置 `labelPosition="relative"` 将标签和正文分列。
- `pending` 接收布尔值或字符串。提供 `pendingContent` 会添加待完成节点并优先使用自定义内容。可通过 `dot` 替换待完成节点的默认加载图标。
- `Timeline.Item` 与 `TimelineItem` 等价，支持 `label`、`dot`、`dotType`、`dotColor`、`lineType` 和 `lineColor`。
