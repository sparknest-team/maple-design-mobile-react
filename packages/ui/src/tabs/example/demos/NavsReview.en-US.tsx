import { useRef, useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function NavsReview() {
  const [editable, setEditable] = useState(true);
  const [addable, setAddable] = useState(true);
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [active, setActive] = useState<TabsName>("one");
  const [items, setItems] = useState([
    { key: "one", title: "Label 1" },
    { key: "two", title: "Label 2" },
  ]);
  const nextRef = useRef(3);

  function add() {
    const key = String(nextRef.current++);
    setItems(prev => [...prev, { key, title: `Label ${key}` }]);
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
          Allow closing
        </MpCheckbox>
        <MpCheckbox checked={addable} onValueChange={next => setAddable(next === true)}>
          Show add action
        </MpCheckbox>
        <MpCheckbox checked={autoSwitch} onValueChange={next => setAutoSwitch(next === true)}>
          Switch automatically on add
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
          aria-label="Delivery review tag"
          prefix={<MpTag>Dynamic tag</MpTag>}
          suffix={<MpTag>{`Total ${items.length} items`}</MpTag>}
          addIcon={<MpTag>+</MpTag>}
        >
          {items.map(item => (
            <MpTabNav key={item.key} name={item.key} title={item.title} />
          ))}
        </MpTabsNavs>
        <MpTabsItems>
          {items.map(item => (
            <MpTabItem key={item.key} name={item.key}>{`${item.title} Content`}</MpTabItem>
          ))}
        </MpTabsItems>
      </MpTabs>
      <p role="status">{`Current label: ${active}; Quantity: ${items.length}`}</p>
    </>
  );
}
