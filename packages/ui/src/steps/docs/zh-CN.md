# 发货进度

通过 React Portal 渲染步骤条时，左右方向键按最近 DOM 元素的阅读方向移动焦点。没有显式方向时使用 LocaleProvider 提供的方向。切换方向立即生效，按 Enter 或空格才选中当前步骤。

受控状态传入 `modelValue`。激活新步骤时，`onValueChange` 通知提议值，随后 `onChange` 提供新旧步骤和原始事件。

```tsx
import { useState } from "react";
import { type StepsType } from "@maple-design/ui-react/steps";

export default function ShipmentProgress() {
  const [current, setCurrent] = useState(2);
  const [type, setType] = useState<StepsType>("default");
  return (
    <>
      <label>
        步骤条样式
        <select value={type} onChange={event => setType(event.target.value as StepsType)}>
          <option value="default">标准</option>
          <option value="arrow">箭头</option>
          <option value="dot">点状</option>
          <option value="navigation">导航</option>
        </select>
      </label>
      <MpSteps type={type} aria-label="发货进度" modelValue={current} changeable onValueChange={setCurrent}>
        <MpSteps.Step title="已接单" />
        <MpSteps.Step title="打包中" />
        <MpSteps.Step title="已发货" />
      </MpSteps>
    </>
  );
}
```
