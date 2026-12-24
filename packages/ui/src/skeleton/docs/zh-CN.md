# 骨架屏 Skeleton

```tsx
import { useState } from "react";

export default function DeliveryPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <section>
      <MpButton htmlType="button" onClick={() => setLoading(value => !value)}>
        {loading ? "显示配送信息" : "重新加载"}
      </MpButton>
      <MpSkeleton
        loading={loading}
        template={
          <>
            <MpSkeleton.Shape shape="circle" size="sm" />
            <MpSkeleton.Line rows={2} widths={["80%", "120"]} />
          </>
        }
      >
        <p>配送单已就绪</p>
      </MpSkeleton>
    </section>
  );
}
```

| 属性 | 用法 |
| --- | --- |
| `loading`、`animation` | 默认开启。加载结束后根节点解除忙碌状态并显示 children。 |
| `title`、`card`、`avatar` | 分别显示标题、卡片和头像占位，可用 titleWidth、cardHeight、avatarSize 指定尺寸。 |
| `rows`、`rowsWidth` | 默认显示三行，小数行数向下取整。每行可指定像素宽度或 CSS 长度。 |
| `fullscreen`、`fullscreenZIndex` | 全屏占位覆盖视口，默认层级为 100。 |
| `template` | 加载时替换默认骨架布局，全屏模式优先。 |

使用 `Skeleton.Line` 指定各行宽度、行高与行间距。使用 `Skeleton.Shape` 设置方形或圆形占位，尺寸支持 sm、md、lg。两者也可从组件入口具名导入。

全屏占位采用固定定位。带 `transform`、相关 `will-change` 或 `contain` 的祖先可能限制覆盖范围。内置动画会响应系统的减少动态效果设置，加载与否由调用方的 `loading` 控制。
