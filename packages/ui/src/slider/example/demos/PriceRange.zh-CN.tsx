import { useId, useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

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
