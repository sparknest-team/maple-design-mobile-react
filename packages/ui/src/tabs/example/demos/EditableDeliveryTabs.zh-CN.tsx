import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { TabsName } from "@maple-design/ui-react/tabs";

const initial = [
  { name: "overview", title: "总览" },
  { name: "tracking", title: "物流跟踪" },
];

export default function EditableDeliveryTabs() {
  const [panes, setPanes] = useState(initial);
  const [noteHost, setNoteHost] = useState<HTMLDivElement | null>(null);
  const [saved, setSaved] = useState(0);
  const sequence = useRef(0);

  function add() {
    const id = ++sequence.current;
    setPanes(previous => [...previous, { name: "draft-" + id, title: "发货草稿 " + id }]);
  }

  function remove(name: TabsName) {
    setPanes(previous => previous.filter(pane => pane.name !== name));
  }

  return (
    <section aria-label="可编辑标签">
      <p>使用新增按钮添加草稿，聚焦草稿标签后按 Delete 可关闭。上方的按钮可独立保存物流备注。</p>
      <div ref={setNoteHost} />
      <p role="status">已保存备注 {saved}</p>
      <MpTabs defaultValue="overview" tabListAriaLabel="可编辑标签" editable showAddButton autoSwitch onAdd={add} onDelete={remove}>
        {panes.map(pane => <MpTabPane key={pane.name} name={pane.name} closable={pane.name !== "overview"} title={<>
          {pane.title}
          {pane.name === "tracking" && noteHost && createPortal(
            <button type="button" onClick={() => setSaved(count => count + 1)}>保存物流备注</button>, noteHost,
          )}
        </>}>
          <p>{pane.title}</p>
        </MpTabPane>)}
      </MpTabs>
    </section>
  );
}
