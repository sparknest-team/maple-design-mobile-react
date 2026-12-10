# 空状态

```tsx
import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function SavedItems() {
  const [saved, setSaved] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      {saved ? (
        <p>阅读清单 <button type="button" onClick={() => setSaved(false)}>移除</button></p>
      ) : (
        <MpEmpty imageSize="sm" extra={<button type="button" onClick={() => setSaved(true)}>创建清单</button>} />
      )}
    </MpLocaleProvider>
  );
}
```

## 默认属性

包根和 empty 子路径均导出 `emptyProps`。`Empty.setPropsDefaults({ imageSize: 32 })` 将默认图片尺寸设为 32px。单个实例仍可通过 `imageSize` 指定尺寸；传 `showIcon={false}` 可隐藏图片。

## 内容与图像属性

| 属性 | 行为 |
| --- | --- |
| `description`、`children` | 子节点可自定义描述。描述字符串为空或省略时，使用当前语言的空状态文案。 |
| `image`、`imageUrl`、`alt` | 自定义图像节点优先于 URL。使用 URL 时，图片读取传入的替代文本。内置图标仅作装饰。 |
| `imageSize` | 接受 `xs`、`sm`、`md`（默认）、`lg`、`xl`、以像素为单位的数字，或 `3rem` 等 CSS 长度。 |
| `showIcon`、`showDescription` | 均默认为 true，可分别控制图像和描述。 |
| `extra` | 显示在描述下方，隐藏图像或描述后仍可使用。 |
