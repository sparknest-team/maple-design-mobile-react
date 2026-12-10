import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const options = [
  { value: "priority", label: "重点", tagProps: { status: "warning" as const, closable: false } },
  { value: "route", label: "在途", tagProps: { status: "info" as const } },
  { value: "handoff", label: "可交接", tagProps: { status: "success" as const } },
];

export default function SelectTagOptions() {
  const [value, setValue] = useState(["priority","route","handoff"]);
  const [fold, setFold] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <div style={{ maxWidth: 400 }}>
        <label><input type="checkbox" checked={fold} onChange={event => setFold(event.currentTarget.checked)} /> 折叠多余标签</label>
        <MpSelect aria-label="订单标签" editMode="direct" multiple value={value} options={options}
          maxTagCount={fold ? 1 : 0} tagNowrap onValueChange={next => setValue(Array.isArray(next) ? next.filter(item => typeof item === "string") : [])} />
        <output>{JSON.stringify(value)}</output>
      </div>
    </MpLocaleProvider>
  );
}
