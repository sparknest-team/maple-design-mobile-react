import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { TabsName } from "@maple-design/ui-react/tabs";
import { enUS } from "@maple-design/ui-react/locale";

const initial = [
  { name: "overview", title: "Overview" },
  { name: "tracking", title: "Tracking" },
];

export default function EditableDeliveryTabs() {
  const [panes, setPanes] = useState(initial);
  const [noteHost, setNoteHost] = useState<HTMLDivElement | null>(null);
  const [saved, setSaved] = useState(0);
  const sequence = useRef(0);

  function add() {
    const id = ++sequence.current;
    setPanes(previous => [...previous, { name: "draft-" + id, title: "Dispatch draft " + id }]);
  }

  function remove(name: TabsName) {
    setPanes(previous => previous.filter(pane => pane.name !== name));
  }

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Editable tabs">
        <p>Use Add to create a draft. Focus a draft tab and press Delete to close it. The Tracking note button works independently.</p>
        <div ref={setNoteHost} />
        <p role="status">Notes saved {saved}</p>
        <MpTabs defaultValue="overview" tabListAriaLabel="Editable tabs" editable showAddButton autoSwitch onAdd={add} onDelete={remove}>
          {panes.map(pane => <MpTabPane key={pane.name} name={pane.name} closable={pane.name !== "overview"} title={<>
            {pane.title}
            {pane.name === "tracking" && noteHost && createPortal(
              <MpButton size="sm" onClick={() => setSaved(count => count + 1)}>Save tracking note</MpButton>, noteHost,
            )}
          </>}>
            <p>{pane.title}</p>
          </MpTabPane>)}
        </MpTabs>
      </section>
    </MpLocaleProvider>
  );
}
