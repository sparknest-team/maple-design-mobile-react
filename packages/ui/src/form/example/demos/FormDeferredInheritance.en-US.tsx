import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";
export default function FormDeferredInheritance() {
  const [deferred, setDeferred] = useState(true);
  const [model, setModel] = useState({ carrier: "North Logistics", region: "East district" });
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <>
        <MpCheckbox checked={deferred} onValueChange={next => setDeferred(next === true)}>{"Confirm changes in a popup"}</MpCheckbox>
        <MpForm model={model} layout="vertical" editMode={deferred ? "popup" : "direct"}>
          <MpForm.Item label={"Carrier"} field="carrier">
            <MpInput value={model.carrier} onValueChange={carrier => setModel(previous => ({ ...previous, carrier: carrier ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item label={"Shipping region"} field="region">
            <MpInput editMode="direct" value={model.region} onValueChange={region => setModel(previous => ({ ...previous, region: region ?? "" }))} />
          </MpForm.Item>
        </MpForm>
        <pre>{JSON.stringify(model)}</pre>
      </>
    </MpLocaleProvider>
  );
}
