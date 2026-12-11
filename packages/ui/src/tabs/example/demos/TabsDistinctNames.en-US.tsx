import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function TabsDistinctNames() {
  const [selected, setSelected] = useState<TabsName>(0);
  const [names, setNames] = useState<TabsName[]>([0, "0"]);

  return <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
    <MpTabs value={selected} onChange={setSelected} activationMode="manual" tabListAriaLabel="Report tabs" editable
      showAddButton={false} onDelete={name => {
        const next = names.filter(item => item !== name);
        setNames(next);
        if (selected === name && next.length) setSelected(next[0]);
      }}>
      {names.map(name => (
        <MpTabPane key={typeof name + ":" + name} name={name} closable={typeof name === "string"}
          title={typeof name === "number" ? "Numeric ID" : "Text ID"}>
          {typeof name === "number" ? "Summary linked to the numeric key." : "Draft linked to the text key."}
        </MpTabPane>
      ))}
    </MpTabs>
    <output>{"Current key"} {JSON.stringify(selected)}</output>
  </div>;
}
