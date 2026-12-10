# 回到顶部

即使挂载到其他容器，组件也沿用声明位置的阅读方向。最近的原生 `dir` 优先于 `LocaleProvider` 的设置；给组件传入 `dir="rtl"` 或 `dir="ltr"` 可以显式指定方向。

更换滚动目标会取消旧动画。组件读取目标窗口的减少动态效果偏好；如果该窗口缺少媒体查询接口，则使用应用窗口的偏好。启用减少动态效果后，回到顶部会立即完成。

```tsx
import { useRef } from "react";

export default function Updates() {
  const list = useRef<HTMLDivElement>(null);
  return <div style={{ position: "relative" }}>
    <div ref={list} tabIndex={0} style={{ maxHeight: 160, overflowY: "auto" }}>
      {Array.from({ length: 24 }, (_, index) => <p key={index}>动态 {index + 1}</p>)}
    </div>
    <MpBackTop targetContainer={() => list.current} popupContainer={false}
      visibleHeight={80} duration={200} right={12} bottom={12} aria-label="返回第一条动态" />
  </div>;
}
```
