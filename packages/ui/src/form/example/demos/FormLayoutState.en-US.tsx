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
        <MpSpace wrap align="center" style={{ marginBottom: 12 }}>
          <MpRadio.Group
            variant="enclosed"
            size="sm"
            aria-label="Form layout"
            value={layout}
            options={[
              { label: "Horizontal", value: "horizontal" },
              { label: "Vertical", value: "vertical" },
              { label: "Inline", value: "inline" },
            ]}
            onValueChange={next => {
              if (next === "horizontal" || next === "vertical" || next === "inline") setLayout(next);
            }}
          />
          <MpCheckbox checked={locked} onValueChange={next => setLocked(next === true)}>{"Lock form"}</MpCheckbox>
          <MpCheckbox checked={readPretty} onValueChange={next => setReadPretty(next === true)}>{"Reading mode"}</MpCheckbox>
        </MpSpace>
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
