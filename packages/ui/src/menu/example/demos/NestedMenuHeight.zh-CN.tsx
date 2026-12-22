import { useState } from "react";

const months = Array.from({ length: 12 }, (_, index) => ({
  value: index + 1,
  label: `月份 ${index + 1}`,
}));
const options = [{ value: "month", label: "按月导出", children: months }, ...months];

export default function NestedMenuHeight() {
  const [limit, setLimit] = useState(true);
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <MpCheckbox checked={limit} onValueChange={next => setLimit(next === true)}>限制为 144 像素</MpCheckbox>
      <MpMenu options={options} popupMaxHeight={limit ? 144 : false} submenuTrigger="click">
        <MpButton>选择月份</MpButton>
      </MpMenu>
    </div>
  );
}
