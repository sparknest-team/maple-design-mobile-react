import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const catalog = [{ value: "R-20", label: "西区线路" }, { value: "R-21", label: "加急线路" }];

export default function SelectFallbackOption() {
  const [include, setInclude] = useState(true);
  const [value, setValue] = useState("R-03");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <div style={{ maxWidth: 370 }}>
        <MpCheckbox checked={include} onValueChange={next => setInclude(next === true)}>在菜单中显示已保存线路</MpCheckbox>
        <MpSelect aria-label="配送线路" editMode="direct" value={value} options={catalog} onValueChange={next => setValue(typeof next === "string" ? next : "")}
          showExtraOptions={include} fallbackOption={missing => ({ value: missing, label: `已归档线路 ${String(missing)}` })} />
        <MpButton size="sm" onClick={() => setValue("R-03")}>恢复已保存线路</MpButton>
        <output>{String(value)}</output>
      </div>
    </MpLocaleProvider>
  );
}
