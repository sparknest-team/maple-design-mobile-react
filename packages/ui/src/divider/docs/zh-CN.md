# 分割线 Divider

- [分割线外观与方向](../example/demos/DividerAppearance.zh-CN.tsx)
- [分割线内容与布局](../example/demos/DividerContentFlow.zh-CN.tsx)

```tsx
import { useState } from "react";

export default function SectionDivider() {
  const [compact, setCompact] = useState(false);
  return <section>
    <label><input type="checkbox" checked={compact} onChange={event => setCompact(event.target.checked)} />紧凑间距</label>
    <MpDivider description="配送信息" textAlign="start" type="dashed"
      inset={[12, 24]} spacing={compact ? 4 : 16} />
  </section>;
}
```

## 属性

| 属性 | 用法 |
| --- | --- |
| `orientation` | 默认为 horizontal，设为 vertical 后垂直显示。根 div 向辅助技术提供实际方向。 |
| `inset`、`spacing` | inset 沿分割线缩进逻辑起点和终点；spacing 设置垂直于分割线的外间距，默认 md。两者都接受 xs 至 xl 的预设、CSS 长度，或包含一至两个长度的数组。数字按像素计算。 |
| `description`、`children`、`textAlign` | children 可替换描述文字。文字位置支持 start、center（默认）和 end。 |
| `type` | 支持 solid（默认）、dashed、dotted、double。 |
| `thickness`、`hairline` | thickness 接受至少 1px 的有限数值。开启 hairline 时优先使用主题线宽的一半。 |
| `color`、`opacity` | 设置线条颜色和整个分割线的不透明度。opacity 取值为 0 至 1，设为 0 时保留布局。 |

ref 指向根 div，原生 HTML 和 ARIA 属性透传到该元素。
