# 徽标 Badge

在消息标签旁显示未读数量。

```tsx
import { useState } from "react";

export default function InboxBadge() {
  const [unread, setUnread] = useState(2);
  return <div>
    <MpBadge content={unread} max={3} showZero mode="inline">未读消息</MpBadge>
    <button type="button" onClick={() => setUnread(count => count + 1)}>接收消息</button>
    <button type="button" onClick={() => setUnread(0)}>标为已读</button>
  </div>;
}
```

## 属性

| 属性 | 用法 |
| --- | --- |
| `content`、`max` | 支持文本或有限非负数。默认上限为 99，超出后显示 99+。将 max 设为 0 可显示完整数字。 |
| `dot`、`badgeContent` | 省略 content 或开启 dot 时显示状态点。可通过 badgeContent 传入 React 节点替换标记。 |
| `show`、`showZero` | show 默认开启，零值默认隐藏。开启 showZero 后显示零。隐藏标记时保留宿主。 |
| `children`、`description`、`mode` | children 提供宿主，未传时使用 description。默认采用 floating 模式，独立徽标采用 inline 布局。 |
| `position`、`inlinePosition` | 浮动位置支持 top-left、top-right（默认）、bottom-left、bottom-right、left、right，在 RTL 下保持物理位置。内联位置 start、end（默认）跟随书写方向。 |
| `offsetX`、`offsetY` | 接受有限像素值，默认为 0。内联布局只使用 offsetY，作用于对应的块轴外边距。 |
| `size`、`status`、`variant` | 默认值分别为 md、danger、default。variant 也可设为 outline 或 tonal。 |
| `color`、`textColor` | color 设置填充或描边颜色，textColor 可单独覆盖标记文字颜色。 |

ref 指向根 span。原生属性及 ARIA 属性透传到该元素。

省略 `children` 时使用 `description`。显式传入 `children={null}` 会保留空的关联内容，仍按设定模式排列。传入 `badgeContent={null}` 可保留自定义标记的位置并留空。
