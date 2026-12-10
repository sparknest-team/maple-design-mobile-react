import { useState } from "react";
import type { FormLayout } from "@maple-design/ui-react/form";
import { enUS } from "@maple-design/ui-react/locale";
export default function FormLayoutState() {
  const [layout, setLayout] = useState<FormLayout>("horizontal");
  const [locked, setLocked] = useState(false);
  const [readPretty, setReadPretty] = useState(false);
  const [model, setModel] = useState({ owner: "Inventory team", note: "Leave at the east entrance" });
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <>
        <label>{"Form layout"}{" "}
          <select value={layout} onChange={event => {
            const value = event.currentTarget.value;
            if (value === "horizontal" || value === "vertical" || value === "inline") setLayout(value);
          }}>
            <option value="horizontal">{"Horizontal"}</option>
            <option value="vertical">{"Vertical"}</option>
            <option value="inline">{"Inline"}</option>
          </select>
        </label>{" "}
        <label><input type="checkbox" checked={locked} onChange={event => setLocked(event.currentTarget.checked)} /> {"Lock form"}</label>{" "}
        <label><input type="checkbox" checked={readPretty} onChange={event => setReadPretty(event.currentTarget.checked)} /> {"Reading mode"}</label>
        <MpForm model={model} layout={layout} disabled={locked} readPretty={readPretty}>
          <MpForm.Item label={"Owner"} field="owner">
            <MpInput value={model.owner} onValueChange={owner => setModel(previous => ({ ...previous, owner: owner ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item label={"Delivery note"} field="note" layout="vertical" disabled={false}>
            <MpInput value={model.note} onValueChange={note => setModel(previous => ({ ...previous, note: note ?? "" }))} />
          </MpForm.Item>
        </MpForm>
      </>
    </MpLocaleProvider>
  );
}
