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
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="字段状态"
          value={state}
          options={[
            { label: "可编辑", value: "editable" },
            { label: "禁用", value: "disabled" },
            { label: "只读", value: "readonly" },
          ]}
          onValueChange={next => {
            if (next === "editable" || next === "disabled" || next === "readonly") setState(next);
          }}
        />
        <MpSelect aria-label="备用配送站点" editMode="direct" options={sites} value={value} onValueChange={next => setValue(typeof next === "string" ? next : "")}
          disabled={state === "disabled"} readOnly={state === "readonly"} onOpenChange={setLast} />
        <output aria-live="polite">{last ? "菜单已打开" : "菜单已关闭"}</output>
      </div>
    </MpLocaleProvider>
  );
}
