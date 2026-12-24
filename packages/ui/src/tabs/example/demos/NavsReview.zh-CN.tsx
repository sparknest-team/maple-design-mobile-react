import { useRef, useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function NavsReview() {
  const [editable, setEditable] = useState(true);
  const [addable, setAddable] = useState(true);
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [active, setActive] = useState<TabsName>("one");
  const [items, setItems] = useState([
    { key: "one", title: "标签 1" },
    { key: "two", title: "标签 2" },
  ]);
  const nextRef = useRef(3);

  function add() {
    const key = String(nextRef.current++);
    setItems(prev => [...prev, { key, title: `标签 ${key}` }]);
  }

  function remove(key: TabsName) {
    setItems(prev => {
      const index = prev.findIndex(item => item.key === key);
      const filtered = prev.filter(item => item.key !== key);
      if (active === key) {
        setActive(filtered[Math.min(index, filtered.length - 1)]?.key ?? "");
      }
      return filtered;
    });
  }

  return (
    <>
      <MpSpace wrap>
        <MpCheckbox checked={editable} onValueChange={next => setEditable(next === true)}>
          允许关闭
        </MpCheckbox>
        <MpCheckbox checked={addable} onValueChange={next => setAddable(next === true)}>
          显示新增
        </MpCheckbox>
        <MpCheckbox checked={autoSwitch} onValueChange={next => setAutoSwitch(next === true)}>
          新增自动切换
        </MpCheckbox>
      </MpSpace>
      <MpTabs
        value={active}
        onValueChange={setActive}
        editable={editable}
        showAddButton={addable}
        autoSwitch={autoSwitch}
        onAdd={add}
        onDelete={remove}
      >
        <MpTabsNavs
          aria-label="交付审查标签"
          prefix={<MpTag>动态标签</MpTag>}
          suffix={<MpTag>{`共 ${items.length} 项`}</MpTag>}
          addIcon={<MpTag>＋</MpTag>}
        >
          {items.map(item => (
            <MpTabNav key={item.key} name={item.key} title={item.title} />
          ))}
        </MpTabsNavs>
        <MpTabsItems>
          {items.map(item => (
            <MpTabItem key={item.key} name={item.key}>{`${item.title} 内容`}</MpTabItem>
          ))}
        </MpTabsItems>
      </MpTabs>
      <p role="status">{`当前标签：${active}；数量：${items.length}`}</p>
    </>
  );
}
