# 图标

在 React 19.2 及以上版本中，通过 Activity 重新显示图标时，会立即显示当前名称对应的图标。之后更改名称时仍使用设定的过渡动画。移除自定义子内容时，也会立即显示当前注册的图标。

在 IconProvider 的 icons 中注册图标组件。名称 in-transit 对应 IconInTransit，直接传入的子元素优先显示。

在独立 SVG 图标上使用 `spin` 时，应用需引入 `@maple-design/icons-react/style.css`。图标按钮应给按钮本身提供可访问名称。条件子内容消失后会恢复当前注册图标，未注册名称显示为空。

```tsx
import { useState } from "react";
import { IconProvider } from "@maple-design/ui-react/icon";

const icons = {
  IconInTransit: () => <span aria-hidden="true">🚚</span>,
  IconDelivered: () => <span aria-hidden="true">📦</span>,
};

export default function DeliveryStatus() {
  const [delivered, setDelivered] = useState(false);
  return (
    <IconProvider icons={icons}>
      <MpIcon
        role="img"
        aria-label={delivered ? "已送达" : "配送中"}
        name={delivered ? "delivered" : "in-transit"}
        transition={160}
        size={24}
      />
      <button type="button" onClick={() => setDelivered((value) => !value)}>
        切换配送状态
      </button>
    </IconProvider>
  );
}
```

安装 `@maple-design/icons-react` 即可浏览品牌图标。点击图标可复制可独立使用的组件示例。[可搜索的图标目录](../example/demos/IconCatalogDemo.zh-CN.tsx)
