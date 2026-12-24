import { useRef, useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function EditableDeliveryTabs() {
  const [tabs, setTabs] = useState([
    { key: "1", title: "标签 1", content: "标签 1 内容" },
    { key: "2", title: "标签 2", content: "标签 2 内容" },
    { key: "3", title: "固定标签", content: "该标签不可关闭" },
  ]);
  const countRef = useRef(4);

  function add() {
    const key = String(countRef.current++);
    setTabs(prev => [...prev, { key, title: `标签 ${key}`, content: `标签 ${key} 内容` }]);
  }

  function remove(key: TabsName) {
    setTabs(prev => prev.filter(tab => tab.key !== key));
  }

  return (
    <MpTabs variant="card" editable showAddButton autoSwitch onAdd={add} onDelete={remove}>
      <MpTabsNavs aria-label="可编辑标签">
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
