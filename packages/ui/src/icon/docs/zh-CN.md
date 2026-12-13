# 图标

在 React 19.2 及以上版本中，通过 Activity 重新显示图标时，会立即显示当前名称对应的图标。之后更改名称时仍使用设定的过渡动画。移除自定义子内容时，也会立即显示当前注册的图标。

在 IconProvider 的 icons 中注册图标组件。名称 arrow-left 对应 IconArrowLeft，直接传入的子元素优先显示。

在独立 SVG 图标上使用 `spin` 时，应用需引入 `@maple-design/icons-react/style.css`。图标按钮应给按钮本身提供可访问名称。条件子内容消失后会恢复当前注册图标，未注册名称显示为空。

```tsx
import { useState } from "react";
import { IconProvider } from "@maple-design/ui-react/icon";

const icons = {
  IconArrowLeft: MIconArrowLeft,
  IconArrowRight: MIconArrowRight,
};

export default function IconDynamicName() {
  const [iconName, setIconName] = useState("arrow-left");
  return (
    <IconProvider icons={icons}>
      <MpSpace align="center" size={16}>
        <MpButton onClick={() => setIconName((value) => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          切换图标
        </MpButton>
        <MpIcon role="img" aria-label={iconName} name={iconName} transition={300} size={32} />
      </MpSpace>
    </IconProvider>
  );
}
```

安装 `@maple-design/icons-react` 即可浏览品牌图标。点击图标可复制可独立使用的组件示例。[可搜索的图标目录](../example/demos/IconCatalogDemo.zh-CN.tsx)
