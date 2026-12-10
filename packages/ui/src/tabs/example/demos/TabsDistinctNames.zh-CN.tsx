import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function TabsDistinctNames() {
  const [selected, setSelected] = useState<TabsName>(0);
  const [names, setNames] = useState<TabsName[]>([0, "0"]);

  return <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
    <MpTabs value={selected} onChange={setSelected} activationMode="manual" tabListAriaLabel="报告页签" editable
      showAddButton={false} onDelete={name => {
        const next = names.filter(item => item !== name);
        setNames(next);
        if (selected === name && next.length) setSelected(next[0]);
      }}>
      {names.map(name => (
        <MpTabPane key={typeof name + ":" + name} name={name} closable={typeof name === "string"}
          title={typeof name === "number" ? "数字编号" : "文本编号"}>
          {typeof name === "number" ? "数字编号对应的摘要。" : "文本编号对应的草稿。"}
        </MpTabPane>
      ))}
    </MpTabs>
    <output>{"当前编号"} {JSON.stringify(selected)}</output>
  </div>;
}
