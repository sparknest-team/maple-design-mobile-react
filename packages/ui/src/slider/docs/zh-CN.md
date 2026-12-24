# 价格范围

方向键每次调整 5 元。按 Home 或 End 可到达当前滑块的下限或上限。

```tsx
import { useId, useState } from "react";
import { type SliderModelValue } from "@maple-design/ui-react/slider";

export default function PriceRange() {
  const [price, setPrice] = useState<SliderModelValue>([20, 60]);
  const sliderId = useId();
  const helpId = useId();
  const [minimum, maximum] = Array.isArray(price) ? price : [];
  const invalid = minimum !== undefined && maximum !== undefined && maximum - minimum < 10;
  return (
    <MpFormItem label="价格范围" htmlFor={sliderId}>
      <MpSlider id={sliderId} range showInput value={price} onValueChange={setPrice} min={0} max={100} step={5}
        status={invalid ? "danger" : undefined} aria-describedby={helpId} ariaLabel={["最低价格", "最高价格"]} showTooltip="always"
        formatTooltip={amount => `¥${amount}`} />
      <p id={helpId}>{invalid ? "两个价格至少相差 10 元。" : "可拖动滑块，或直接输入价格，步长为 5 元。"}</p>
    </MpFormItem>
  );
}
```

范围滑块设为 `editMode="popup"` 时，调用 `ref.current?.focus(1)` 会请求打开编辑器并聚焦上限滑块。`focus(0)` 聚焦下限滑块。受控模式下，由外层在收到 `onOpenChange(true)` 后决定是否打开。调用 `blur()` 会移开当前控件的焦点，编辑器保持打开。

[垂直滑块与范围](../example/demos/SliderVerticalDemo.zh-CN.tsx) · [拖动与中断](../example/demos/InteractionSession.zh-CN.tsx)

可用 `SliderEmits` 声明 `onStart`、`onChange` 和 `onEnd` 回调，用 `SliderSlots` 声明自定义滑块按钮（`renderButton`）和阅读态内容（`renderRead`）。

## 将零视为未评分

在必填字段中配置 `emptyValues={[0]}`，使 Form.Item 将零视为未填写。滑块和评分仍可以输出零。

[查看完整示例](../example/demos/InteractionStates.zh-CN.tsx)

[API 参考](api.zh-CN.md)
