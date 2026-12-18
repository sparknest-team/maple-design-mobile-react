import { useId, useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function PriceRange() {
  const [price, setPrice] = useState<SliderModelValue>([20, 60]);
  const sliderId = useId();
  const helpId = useId();
  const [minimum, maximum] = Array.isArray(price) ? price : [];
  const invalid = minimum !== undefined && maximum !== undefined && maximum - minimum < 10;
  return (
    <MpFormItem label="Price range" htmlFor={sliderId}>
      <MpSlider id={sliderId} range showInput value={price} onValueChange={setPrice} min={0} max={100} step={5}
        status={invalid ? "danger" : undefined} aria-describedby={helpId} ariaLabel={["Minimum price", "Maximum price"]} showTooltip="always"
        formatTooltip={amount => `¥${amount}`} />
      <p id={helpId}>{invalid ? "Choose prices at least ¥10 apart." : "Drag a handle or enter a price in steps of ¥5."}</p>
    </MpFormItem>
  );
}
