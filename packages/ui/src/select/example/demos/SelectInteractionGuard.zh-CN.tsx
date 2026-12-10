import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const sites = [{ value: "north", label: "北区站点" }, { value: "south", label: "南区站点" }];

export default function SelectInteractionGuard() {
  const [value, setValue] = useState("north");
  const [state, setState] = useState<"editable" | "disabled" | "readonly">("editable");
  const [last, setLast] = useState(false);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <label>{"字段状态"}{" "}
          <select value={state} onChange={event => {
            const next = event.currentTarget.value;
            if (next === "editable" || next === "disabled" || next === "readonly") setState(next);
          }}>
            <option value="editable">可编辑</option>
            <option value="disabled">禁用</option>
            <option value="readonly">只读</option>
          </select>
        </label>
        <MpSelect aria-label="备用配送站点" editMode="direct" options={sites} value={value} onValueChange={next => setValue(typeof next === "string" ? next : "")}
          disabled={state === "disabled"} readOnly={state === "readonly"} onOpenChange={setLast} />
        <output aria-live="polite">{last ? "菜单已打开" : "菜单已关闭"}</output>
      </div>
    </MpLocaleProvider>
  );
}
