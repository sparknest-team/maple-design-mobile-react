import { useRef, useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function EditableDeliveryTabs() {
  const [tabs, setTabs] = useState([
    { key: "1", title: "Label 1", content: "Label 1 Content" },
    { key: "2", title: "Label 2", content: "Label 2 Content" },
    { key: "3", title: "Fixed tag", content: "This tag cannot be closed." },
  ]);
  const countRef = useRef(4);

  function add() {
    const key = String(countRef.current++);
    setTabs(prev => [...prev, { key, title: `Label ${key}`, content: `Label ${key} Content` }]);
  }

  function remove(key: TabsName) {
    setTabs(prev => prev.filter(tab => tab.key !== key));
  }

  return (
    <MpTabs variant="card" editable showAddButton autoSwitch onAdd={add} onDelete={remove}>
      <MpTabsNavs aria-label="Editable tag">
        {tabs.map(tab => (
          <MpTabNav key={tab.key} name={tab.key} title={tab.title} closable={tab.key !== "3"} />
        ))}
      </MpTabsNavs>
      <MpTabsItems>
        {tabs.map(tab => (
          <MpTabItem key={tab.key} name={tab.key}>
            {tab.content}
          </MpTabItem>
        ))}
      </MpTabsItems>
    </MpTabs>
  );
}
